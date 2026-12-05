extends Node2D

@onready var map_geometry = $MapGeometry
@onready var wall_layer = $MapGeometry/Walls
@onready var floor_layer = $MapGeometry/Floor
@onready var maze_internal_wall_collisions = $MapGeometry/MazeInternalWallCollisions
@onready var checkpoint_marker = $MapGeometry/MazeCheckpoint/CheckpointMarker
@onready var checkpoint_marker_active = $MapGeometry/MazeCheckpoint/CheckpointMarkerActive
@onready var stairs_sprite = $MapGeometry/StairsDown/StairsSprite
@onready var padlock_sprite = $MapGeometry/LockedGate/LockSprite
@onready var player = $Player
@onready var easy_route_arrows = $MapGeometry/EasyRouteArrows
@onready var first_room_arrows = $MapGeometry/EasyRouteArrows/FirstRoom
@onready var second_room_arrows = $MapGeometry/EasyRouteArrows/SecondRoom
@onready var key_room_arrows = $MapGeometry/EasyRouteArrows/KeyRoom
@onready var locked_room_arrows = $MapGeometry/EasyRouteArrows/LockedRoom
@onready var fourth_room_arrows = $MapGeometry/EasyRouteArrows/FourthRoom
@onready var maze_arrows = $MapGeometry/EasyRouteArrows/Maze
@onready var treasure_room_arrows = $MapGeometry/EasyRouteArrows/TreasureRoom

var has_key = false
var trap_triggered = false
var level_finished = false
var checkpoint_position = Vector2.ZERO

func _ready():
	checkpoint_position = player.global_position
	var easy = get_tree().has_meta("easy_mode_enabled") and bool(get_tree().get_meta("easy_mode_enabled"))
	easy_route_arrows.visible = easy
	first_room_arrows.visible = easy
	second_room_arrows.visible = easy
	key_room_arrows.visible = easy
	locked_room_arrows.hide()
	fourth_room_arrows.hide()
	maze_arrows.hide()
	treasure_room_arrows.hide()

func _on_key_body_entered(body):
	if body != player:
		return
	has_key = true
	if easy_route_arrows.visible:
		_point_arrows_at_exit(first_room_arrows, Vector2(1280, 416))
		_point_arrows_at_exit(second_room_arrows, Vector2(672, 832))
		_point_arrows_at_exit(key_room_arrows, Vector2(672, 2432))
		_point_arrows_at_exit(locked_room_arrows, Vector2(2048, 544))
		_point_arrows_at_exit(fourth_room_arrows, Vector2(3072, 672))
		_point_arrows_at_exit(treasure_room_arrows, Vector2(5664, 1376))
	$MapGeometry/KeyPickup.queue_free()

func _point_arrows_at_exit(arrow_group, exit_position):
	for child in arrow_group.get_children():
		if child is Sprite2D:
			child.global_rotation = Vector2.UP.angle_to(exit_position - child.global_position)

func _on_trap_body_entered(body):
	if body != player or trap_triggered:
		return
	if body.get("is_phasing") == true:
		return
	trap_triggered = true
	var scene = get_tree().current_scene
	if scene and scene.has_method("flash_red_screen"):
		scene.call("flash_red_screen")
	await get_tree().create_timer(0.4).timeout
	if is_instance_valid(body):
		body.global_position = checkpoint_position
		if body is CharacterBody2D:
			body.velocity = Vector2.ZERO
		if is_instance_valid(scene) and scene.has_method("trigger_respawn_echo"):
			scene.call("trigger_respawn_echo")
	trap_triggered = false

func _on_maze_checkpoint_body_entered(body):
	if body != player:
		return
	checkpoint_position = $MapGeometry/MazeCheckpoint.global_position
	checkpoint_marker.hide()
	checkpoint_marker_active.show()

func _on_stairs_body_entered(body):
	if body != player or level_finished:
		return
	level_finished = true
	var scene = get_tree().current_scene
	if scene and scene.has_method("show_level_complete_screen"):
		scene.call("show_level_complete_screen")

func _on_unlock_zone_body_entered(body):
	if body != player or not has_key:
		return
	has_key = false
	$MapGeometry/UnlockZone.set_deferred("monitoring", false)
	play_gate_open()

func play_gate_open():
	var gate = $MapGeometry/LockedGate
	var door_panel = gate.get_node("DoorPanel")
	var lock_sprite = gate.get_node("LockSprite")
	var bars = [
		gate.get_node("BarLeft"),
		gate.get_node("BarCenterLeft"),
		gate.get_node("BarCenterRight"),
		gate.get_node("BarRight"),
	]
	var tween = gate.create_tween()
	# 16 padlock frames (0..15) across a 20x33 sheet
	tween.tween_method(func(t):
		var frame = clampi(int(round(t)), 0, 15)
		padlock_sprite.region_rect = Rect2(frame * 20, 0, 20, 33)
	, 0.0, 15.0, 0.45)
	tween.tween_property(lock_sprite, "modulate:a", 0.0, 0.2)
	tween.parallel().tween_property(door_panel, "rotation", deg_to_rad(-45.0), 0.5)
	for bar in bars:
		tween.parallel().tween_property(bar, "scale:x", 0.0, 0.5)
	tween.tween_callback(func():
		# Clear locked gate wall tiles at columns 19 and 20, rows 5..7
		for y in range(5, 8):
			wall_layer.erase_cell(Vector2i(19, y))
			wall_layer.erase_cell(Vector2i(20, y))
		if easy_route_arrows.visible:
			locked_room_arrows.show()
			fourth_room_arrows.show()
			maze_arrows.show()
			treasure_room_arrows.show()
		gate.queue_free()
		if easy_route_arrows.visible:
			call_deferred("_point_maze_arrows_along_walkable_path", Vector2(4896, 1312))
	)

func _point_maze_arrows_along_walkable_path(exit_position):
	var grid = _build_walkable_grid()
	if grid == null:
		return
	var target_cell = _nearest_walkable_cell(exit_position, grid)
	for child in maze_arrows.get_children():
		var arrow = child as Sprite2D
		if arrow == null:
			continue
		var start_cell = _nearest_walkable_cell(arrow.global_position, grid)
		var path = grid.get_id_path(start_cell, target_cell)
		if path.size() < 2:
			continue
		var next_position = floor_layer.to_global(floor_layer.map_to_local(path[1]))
		arrow.global_rotation = Vector2.UP.angle_to(next_position - arrow.global_position)

func _build_walkable_grid():
	var region = floor_layer.get_used_rect()
	if region.size.x <= 0 or region.size.y <= 0:
		return null
	var grid = AStarGrid2D.new()
	grid.region = region
	grid.diagonal_mode = AStarGrid2D.DIAGONAL_MODE_NEVER
	grid.default_compute_heuristic = AStarGrid2D.HEURISTIC_MANHATTAN
	grid.default_estimate_heuristic = AStarGrid2D.HEURISTIC_MANHATTAN
	grid.update()
	grid.fill_solid_region(region, true)
	for cell in floor_layer.get_used_cells():
		var cell_world_position = floor_layer.to_global(floor_layer.map_to_local(cell))
		var wall_cell = wall_layer.local_to_map(wall_layer.to_local(cell_world_position))
		if wall_layer.get_cell_source_id(wall_cell) != -1:
			continue
		if _inside_maze_internal_wall(cell_world_position):
			continue
		grid.set_point_solid(cell, false)
	return grid

func _inside_maze_internal_wall(world_position):
	for child in maze_internal_wall_collisions.get_children():
		var collision_shape = child as CollisionShape2D
		if collision_shape == null or collision_shape.disabled or collision_shape.shape == null:
			continue
		if collision_shape.shape.get_rect().has_point(collision_shape.to_local(world_position)):
			return true
	return false

func _nearest_walkable_cell(world_position, grid):
	var desired_cell = floor_layer.local_to_map(floor_layer.to_local(world_position))
	if grid.region.has_point(desired_cell) and not grid.is_point_solid(desired_cell):
		return desired_cell
	var nearest_cell = desired_cell
	var nearest_distance = INF
	for y in range(grid.region.position.y, grid.region.end.y):
		for x in range(grid.region.position.x, grid.region.end.x):
			var candidate = Vector2i(x, y)
			if grid.is_point_solid(candidate):
				continue
			var candidate_world = floor_layer.to_global(floor_layer.map_to_local(candidate))
			var candidate_distance = candidate_world.distance_squared_to(world_position)
			if candidate_distance < nearest_distance:
				nearest_distance = candidate_distance
				nearest_cell = candidate
	return nearest_cell
