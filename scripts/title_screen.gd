extends Control

func _on_easy_pressed() -> void:
	_start_game(true)

func _on_normal_pressed() -> void:
	_start_game(false)

func _start_game(easy_mode: bool) -> void:
	get_tree().set_meta("easy_mode_enabled", easy_mode)
	get_tree().change_scene_to_file("res://scenes/main.tscn")
