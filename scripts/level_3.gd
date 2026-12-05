extends Node2D

const ECHO_RADIUS_ICON = preload("res://assests/images/Power Ups/Echo Radius Power Up.png")
const ECHO_RECHARGE_ICON = preload("res://assests/images/Power Ups/Echo Recharge Speed Power Up.png")
const CHEST_OPEN_TEXTURE = preload("res://assests/images/tileset/NecromancerDungeon_FreePack/NecromancerDungeon_FreePack/Props/chest_open.png")

@onready var player = $Player
@onready var floor_layer = $MapGeometry/Floor
@onready var echo_radius_power_up = $MapGeometry/EchoRadiusPowerUp
@onready var echo_recharge_power_up = $MapGeometry/EchoRechargePowerUp
@onready var treasure_chest = $MapGeometry/TreasureChest
@onready var treasure_chest_sprite = $MapGeometry/TreasureChest/Sprite2D
@onready var key_pickup = $MapGeometry/KeyPickup
@onready var key_door = $MapGeometry/KeyDoor
@onready var key_door_zone = $MapGeometry/KeyDoorZone
@onready var lever = $MapGeometry/Lever
@onready var lever_sprite = $MapGeometry/Lever/LeverSprite
@onready var lever_door = $MapGeometry/LeverDoor
@onready var pressure_traps = $MapGeometry/PressureTraps
@onready var easy_route_arrows = $MapGeometry/EasyRouteArrows
@onready var power_up_panel = $PowerUpHUD/PowerUpPanel
@onready var power_up_icon = $PowerUpHUD/PowerUpPanel/PowerUpText/PowerUpIcon
@onready var power_up_details = $PowerUpHUD/PowerUpPanel/PowerUpText/PowerUpInfo/PowerUpDetails
@onready var power_up_description = $PowerUpHUD/PowerUpPanel/PowerUpText/PowerUpInfo/PowerUpDescription
@onready var message_timer = $MessageTimer

var level_finished = false
var radius_taken = false
var recharge_taken = false
var has_key = false
var lever_pulled = false
var trap_triggered = false
var trap_respawn_position = Vector2.ZERO

func _ready():
	player.collision_mask = player.collision_mask | 2 # layer 2 is props/obstacles
	trap_respawn_position = player.global_position
	power_up_panel.hide()

	var easy_mode_enabled = get_tree().has_meta("easy_mode_enabled") and bool(get_tree().get_meta("easy_mode_enabled"))
	if easy_route_arrows != null:
		easy_route_arrows.visible = easy_mode_enabled

	for trap_node in pressure_traps.get_children():
		var trap = trap_node as Area2D
		if trap == null:
			continue
		var trap_cell = floor_layer.local_to_map(floor_layer.to_local(trap.global_position))
		if floor_layer.get_cell_source_id(trap_cell) != -1:
			floor_layer.erase_cell(trap_cell)

	echo_radius_power_up.body_entered.connect(_on_echo_radius_power_up_body_entered)
	echo_recharge_power_up.body_entered.connect(_on_echo_recharge_power_up_body_entered)
	treasure_chest.body_entered.connect(_on_treasure_chest_body_entered)
	message_timer.timeout.connect(_on_message_timeout)

func _on_echo_radius_power_up_body_entered(body):
	if body != player or radius_taken:
		return
	radius_taken = true
	echo_radius_power_up.queue_free()
	var main_scene = get_tree().current_scene
	if main_scene and main_scene.has_method("upgrade_echo_radius"):
		main_scene.call("upgrade_echo_radius")
	_show_power_up_message(ECHO_RADIUS_ICON, "ECHO RADIUS UPGRADED", "Your echo pulse now reaches much further")

func _on_echo_recharge_power_up_body_entered(body):
	if body != player or recharge_taken:
		return
	recharge_taken = true
	echo_recharge_power_up.queue_free()
	var main_scene = get_tree().current_scene
	if main_scene and main_scene.has_method("upgrade_echo_recharge"):
		main_scene.call("upgrade_echo_recharge")
	_show_power_up_message(ECHO_RECHARGE_ICON, "ECHO RECHARGE UPGRADED", "Your echo recharges twice as fast")

func _show_power_up_message(icon, title, description):
	power_up_icon.texture = icon
	power_up_details.text = title
	power_up_description.text = description
	power_up_panel.show()
	message_timer.start()

func _on_message_timeout():
	power_up_panel.hide()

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
	if body != player or has_key:
		return
	has_key = true
	key_pickup.queue_free()

func _on_key_door_zone_body_entered(body):
	if body != player or not has_key:
		return
	has_key = false
	key_door_zone.set_deferred("monitoring", false)
	# Gold padlock sheet: 16 frames (0..15), 20x33 each
	_animate_door_open(key_door, 20, 33)

func _on_lever_body_entered(body):
	if body != player or lever_pulled:
		return
	lever_pulled = true
	# Keep original asset path as-is
	lever_sprite.texture = load("res://assests/images/tileset/larchrow-16x16-dungeon-tileset/larchrow-16x16-dungeon-tileset/Tiles/lever_left.png")
	# Red padlock sheet: 16 frames (0..15), 20x30 each
	_animate_door_open(lever_door, 20, 30)

func _animate_door_open(door, frame_width, frame_height):
	var door_tween = door.create_tween()
	var padlock = door.get_node_or_null("PadlockSprite") as Sprite2D
	if padlock != null:
		door_tween.tween_method(func(t):
			var frame = clampi(int(round(t)), 0, 15)
			padlock.region_rect = Rect2(frame * frame_width, 0, frame_width, frame_height)
		, 0.0, 15.0, 0.45)
		door_tween.tween_property(padlock, "modulate:a", 0.0, 0.2)
	var frame = door.get_node("DoorFrame") as Node2D
	var panel = frame.get_node("DoorPanel") as CanvasItem
	door_tween.tween_property(panel, "modulate:a", 0.0, 0.4)
	for bar_name in ["BarLeft", "BarCenterLeft", "BarCenterRight", "BarRight"]:
		var bar = frame.get_node(bar_name) as Node2D
		door_tween.parallel().tween_property(bar, "scale:x", 0.0, 0.4)
	door_tween.tween_callback(func():
		door.queue_free()
	)

func _on_treasure_chest_body_entered(body):
	if body != player or level_finished:
		return
	level_finished = true
	if treasure_chest_sprite != null:
		treasure_chest_sprite.texture = CHEST_OPEN_TEXTURE
	var current_scene = get_tree().current_scene
	if current_scene and current_scene.has_method("show_level_complete_screen"):
		current_scene.call("show_level_complete_screen")
