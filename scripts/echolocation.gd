extends Node2D

@export var level_scenes = PackedStringArray([
	"res://scenes/levels/base_level.tscn",
	"res://scenes/levels/level_2.tscn",
	"res://scenes/levels/level_3.tscn",
])

@onready var darkness = $EcholocationOverlay/Darkness
@onready var echo_status = $EcholocationOverlay/EchoStatus
@onready var red_flash = $EcholocationOverlay/RedFlash
@onready var win_screen = $EcholocationOverlay/WinScreen
@onready var win_title = $EcholocationOverlay/WinScreen/CenterContainer/VBoxContainer/WinTitle
@onready var win_message = $EcholocationOverlay/WinScreen/CenterContainer/VBoxContainer/WinMessage
@onready var win_button = $EcholocationOverlay/WinScreen/CenterContainer/VBoxContainer/WinButton
@onready var echo_cooldown = $EchoCooldown
@onready var level_host = $LevelHost

var pulse_age = -1.0
var pulse_screen_center = Vector2(0.5, 0.5)
var auto_echo_pending = false

var current_level = 0
var player = null

func _ready():
	if get_tree().has_meta("current_level"):
		current_level = int(get_tree().get_meta("current_level"))
	current_level = clampi(current_level, 0, level_scenes.size() - 1)
	_load_level(current_level)
	_apply_echo_upgrades()
	if get_tree().has_meta("respawn_echo_pending"):
		get_tree().remove_meta("respawn_echo_pending")
		auto_echo_pending = true

func _load_level(index):
	var packed = load(level_scenes[index])
	if packed == null:
		push_error("Could not load level scene: %s" % level_scenes[index])
		return
	var level_root = packed.instantiate()
	level_root.name = "Level%d" % (index + 1)
	level_host.add_child(level_root)
	player = level_root.get_node_or_null("Player")
	if player == null:
		push_error("Level %d has no Player node." % (index + 1))

func flash_red_screen():
	red_flash.show()
	red_flash.modulate.a = 0.0
	var flash = create_tween()
	flash.tween_property(red_flash, "modulate:a", 1.0, 0.06)
	flash.tween_property(red_flash, "modulate:a", 0.0, 0.34)
	flash.tween_callback(func():
		red_flash.hide()
	)

func trigger_respawn_echo():
	auto_echo_pending = true

func upgrade_echo_radius():
	get_tree().set_meta("echo_radius_upgraded", true)
	_apply_echo_upgrades()

func upgrade_echo_recharge():
	get_tree().set_meta("echo_recharge_upgraded", true)
	_apply_echo_upgrades()

func _apply_echo_upgrades():
	# Base vs upgraded echo radius (360 vs 560 px)
	var radius = 560.0 if get_tree().has_meta("echo_radius_upgraded") else 360.0
	var darkness_material = darkness.material
	if darkness_material != null:
		darkness_material.set_shader_parameter("max_radius", radius)
	# Base vs upgraded recharge time (4.0s vs 2.0s)
	echo_cooldown.wait_time = 2.0 if get_tree().has_meta("echo_recharge_upgraded") else 4.0

func show_level_complete_screen():
	var level_number = current_level + 1
	win_title.text = "LEVEL %d COMPLETE" % level_number
	if current_level == 1:
		win_title.text = "LEVEL 2 COMPLETE"
		win_message.text = "You finished level 2 and found the stairs down."
		win_button.text = "Continue to Level 3"
	elif level_number >= level_scenes.size():
		win_message.text = "You cleared every level of the dungeon."
		win_button.text = "Play Again"
	else:
		win_message.text = "You finished level %d and found the stairs down." % level_number
		win_button.text = "Continue to Level %d" % (level_number + 1)
	win_screen.show()
	get_tree().paused = true

func _on_win_button_pressed():
	get_tree().paused = false
	if current_level + 1 >= level_scenes.size():
		get_tree().set_meta("current_level", 0)
	else:
		get_tree().set_meta("current_level", current_level + 1)
	get_tree().reload_current_scene()

func _process(delta):
	if player == null:
		return
	if pulse_age >= 0.0:
		pulse_age += delta
	var viewport = get_viewport()
	var viewport_size = get_viewport_rect().size
	var canvas_transform = viewport.get_canvas_transform()
	var player_screen_position = canvas_transform * player.global_position
	if auto_echo_pending:
		pulse_age = 0.0
		pulse_screen_center = player_screen_position / viewport_size
		echo_cooldown.start()
		auto_echo_pending = false
	elif Input.is_action_just_pressed("echolocate") and echo_cooldown.is_stopped():
		pulse_age = 0.0
		pulse_screen_center = player_screen_position / viewport_size
		echo_cooldown.start()

	var darkness_material = darkness.material
	darkness_material.set_shader_parameter("pulse_center", pulse_screen_center)
	darkness_material.set_shader_parameter("player_center", player_screen_position / viewport_size)
	darkness_material.set_shader_parameter("viewport_size", viewport_size)
	darkness_material.set_shader_parameter("pulse_age", pulse_age)
	if echo_cooldown.time_left > 0.0:
		echo_status.text = "ECHO RECHARGING  %.1f s" % echo_cooldown.time_left
	else:
		echo_status.text = "ECHO READY  (E)"
