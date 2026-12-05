extends CharacterBody2D

@onready var anim = $AnimatedSprite2D
var last_dir = Vector2.RIGHT
var is_phasing = false

func _physics_process(_delta):
	var dir = Input.get_vector("left", "right", "up", "down")
	if dir != Vector2.ZERO:
		velocity = dir * 300.0 # move speed in px/sec
		last_dir = dir
	else:
		velocity = Vector2.ZERO

	var prefix = "run" if velocity != Vector2.ZERO else "idle"
	if last_dir.x != 0:
		anim.flip_h = last_dir.x < 0
		anim.play(prefix + "_right")
	elif last_dir.y < 0:
		anim.play(prefix + "_up")
	elif last_dir.y > 0:
		anim.play(prefix + "_down")

	move_and_slide()
