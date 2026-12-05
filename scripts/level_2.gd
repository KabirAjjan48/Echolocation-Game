extends Node2D

@onready var player = $Player
@onready var key_pickup = $MapGeometry/KeyPickup
@onready var key_door = $MapGeometry/KeyDoor
@onready var key_door_zone = $MapGeometry/KeyDoorZone
@onready var bottom_door = $MapGeometry/BottomDoor
@onready var lever = $MapGeometry/Lever
@onready var lever_sprite = $MapGeometry/Lever/LeverSprite
@onready var stairs_down = $MapGeometry/StairsDown
@onready var easy_route_arrows = $MapGeometry/EasyRouteArrows
@onready var arrow_01 = $MapGeometry/EasyRouteArrows/Arrow_01
@onready var arrow_02 = $MapGeometry/EasyRouteArrows/Arrow_02
@onready var arrow_03 = $MapGeometry/EasyRouteArrows/Arrow_03
@onready var arrow_04 = $MapGeometry/EasyRouteArrows/Arrow_04
@onready var arrow_05 = $MapGeometry/EasyRouteArrows/Arrow_05
@onready var arrow_06 = $MapGeometry/EasyRouteArrows/Arrow_06
@onready var arrow_07 = $MapGeometry/EasyRouteArrows/Arrow_07
@onready var floor_layer = $MapGeometry/Floor
@onready var wall_layer = $MapGeometry/Walls
@onready var pressure_traps = $MapGeometry/PressureTraps
@onready var phasing_power_up = $MapGeometry/PhasingPowerUp
@onready var power_up_panel = $PowerUpHUD/PowerUpPanel
@onready var power_up_details = $PowerUpHUD/PowerUpPanel/PowerUpText/PowerUpInfo/PowerUpDetails
@onready var phasing_timer = $PhasingTimer

var has_key = false
var lever_pulled = false
var level_finished = false
var easy_mode_enabled = false
var phase_available = false
var phase_active = false
var normal_player_collision_mask = 3 # layer 2 is props/obstacles
var trap_respawn_position = Vector2.ZERO
var trap_triggered = false
var yellow_key_picked_up = false
var red_lever_pressed = false
var key_pickup_position = Vector2.ZERO
var key_door_position = Vector2.ZERO
var bottom_door_position = Vector2.ZERO
var phasing_power_up_position = Vector2.ZERO

func _ready():
	easy_mode_enabled = get_tree().has_meta("easy_mode_enabled") and bool(get_tree().get_meta("easy_mode_enabled"))
	easy_route_arrows.visible = easy_mode_enabled
	normal_player_collision_mask = player.collision_mask | 2
	player.collision_mask = normal_player_collision_mask
	trap_respawn_position = player.global_position
	power_up_panel.hide()
	for trap_node in pressure_traps.get_children():
		var trap = trap_node as Area2D
		if trap == null:
			continue
		var trap_cell = floor_layer.local_to_map(floor_layer.to_local(trap.global_position))
		if floor_layer.get_cell_source_id(trap_cell) != -1:
			floor_layer.erase_cell(trap_cell)
	phasing_power_up_position = phasing_power_up.global_position
	key_pickup_position = key_pickup.global_position
	key_door_position = key_door.global_position
	bottom_door_position = bottom_door.global_position
	_update_arrow_rotations()

func _process(_delta):
	if phase_active:
		power_up_details.text = "Phasing: %.1f sec" % phasing_timer.time_left

func _unhandled_key_input(event):
	if not phase_available or phase_active or not (event is InputEventKey):
		return
	var key_event = event as InputEventKey
	if key_event.pressed and not key_event.echo and key_event.physical_keycode == KEY_F:
		_activate_phasing()

func _on_phase_power_up_body_entered(body):
	if body != player or phase_available or phase_active:
		return
	phase_available = true
	phasing_power_up.queue_free()
	power_up_panel.show()
	power_up_details.text = "F: Use - lasts 5 sec"

func _activate_phasing():
	if not phase_available or phase_active:
		return
	phase_available = false
	phase_active = true
	player.set("is_phasing", true)
	player.collision_mask = normal_player_collision_mask & ~2
	phasing_timer.start(5.0)
	power_up_details.text = "Phasing: %.1f sec" % phasing_timer.time_left

func _on_phasing_timeout():
	phase_active = false
	player.set("is_phasing", false)
	player.collision_mask = normal_player_collision_mask
	power_up_panel.hide()

func _face(arrow, target_position):
	arrow.rotation = Vector2.UP.angle_to(target_position - arrow.global_position)

func _update_arrow_rotations():
	_face(arrow_01, Vector2(1376, 608))
	_face(arrow_02, phasing_power_up_position)
	_face(arrow_03, arrow_03.global_position + Vector2.DOWN)
	if red_lever_pressed:
		_face(arrow_04, arrow_04.global_position + Vector2.DOWN)
		_face(arrow_05, arrow_04.global_position)
		_face(arrow_06, arrow_06.global_position + Vector2.DOWN)
		_face(arrow_07, bottom_door_position)
	elif yellow_key_picked_up:
		_face(arrow_04, key_door_position)
		_face(arrow_05, key_door_position)
		_face(arrow_06, arrow_06.global_position + Vector2.UP)
		_face(arrow_07, arrow_06.global_position)
	else:
		_face(arrow_04, arrow_04.global_position + Vector2.DOWN)
		_face(arrow_05, arrow_04.global_position)
		_face(arrow_06, Vector2(416, 3232))
		_face(arrow_07, key_pickup_position)

func _on_reset_button_pressed():
	get_tree().paused = false
	get_tree().reload_current_scene()

func _on_trap_body_entered(body):
	if body != player or trap_triggered or body.get("is_phasing") == true:
		return
	trap_triggered = true
	var main_scene = get_tree().current_scene
	if main_scene and main_scene.has_method("flash_red_screen"):
		main_scene.call("flash_red_screen")
	await get_tree().create_timer(0.4).timeout
	if is_instance_valid(body):
		body.global_position = trap_respawn_position
		if body is CharacterBody2D:
			body.velocity = Vector2.ZERO
		if main_scene and main_scene.has_method("trigger_respawn_echo"):
			main_scene.call("trigger_respawn_echo")
	trap_triggered = false

func _on_key_body_entered(body):
	if body != player:
		return
	has_key = true
	yellow_key_picked_up = true
	key_pickup.queue_free()
	_update_arrow_rotations()

func _on_key_door_zone_body_entered(body):
	if body != player or not has_key:
		return
	has_key = false
	key_door_zone.set_deferred("monitoring", false)
	_animate_door_open(key_door, Vector2(0, 1))

func _on_lever_body_entered(body):
	if body != player or lever_pulled:
		return
	lever_pulled = true
	red_lever_pressed = true
	# Keep original asset path as-is
	lever_sprite.texture = load("res://assests/images/tileset/larchrow-16x16-dungeon-tileset/larchrow-16x16-dungeon-tileset/Tiles/lever_left.png")
	_animate_door_open(bottom_door, Vector2(1, 0))
	_update_arrow_rotations()

func _on_stairs_body_entered(body):
	if body != player or level_finished:
		return
	level_finished = true
	var current_scene = get_tree().current_scene
	if current_scene and current_scene.has_method("show_level_complete_screen"):
		current_scene.call("show_level_complete_screen")

func _animate_door_open(door, retract_scale):
	var door_tween = door.create_tween()
	var padlock = door.get_node_or_null("PadlockSprite") as Sprite2D
	if padlock != null:
		# 16 padlock frames (0..15) across a 20x30 sheet
		door_tween.tween_method(func(t):
			var frame = clampi(int(round(t)), 0, 15)
			padlock.region_rect = Rect2(frame * 20, 0, 20, 30)
		, 0.0, 15.0, 0.45)
		door_tween.tween_property(padlock, "modulate:a", 0.0, 0.2)
	var frame = door.get_node("DoorFrame") as Node2D
	var panel = frame.get_node("DoorPanel") as CanvasItem
	door_tween.tween_property(panel, "modulate:a", 0.0, 0.4)
	for bar_name in ["BarLeft", "BarCenterLeft", "BarCenterRight", "BarRight"]:
		var bar = frame.get_node(bar_name) as Node2D
		if retract_scale.x != 1.0:
			door_tween.parallel().tween_property(bar, "scale:x", retract_scale.x, 0.4)
		if retract_scale.y != 1.0:
			door_tween.parallel().tween_property(bar, "scale:y", retract_scale.y, 0.4)
	door_tween.tween_callback(func():
		door.queue_free()
	)
