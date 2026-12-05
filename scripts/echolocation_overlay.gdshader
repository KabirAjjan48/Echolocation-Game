shader_type canvas_item;

uniform vec2 pulse_center = vec2(0.5, 0.5);
uniform vec2 player_center = vec2(0.5, 0.5);
uniform vec2 viewport_size = vec2(1280.0, 720.0);
uniform float pulse_age = -1.0;
uniform float pulse_speed = 850.0;
uniform float reveal_duration = 1.4;
uniform float max_radius = 360.0;
uniform float player_safe_radius = 70.0;

void fragment() {
    vec2 pixel_delta = (SCREEN_UV - pulse_center) * viewport_size;
    float distance_from_pulse = length(pixel_delta);
    float visibility = 0.0;
    if (pulse_age >= 0.0 && distance_from_pulse <= max_radius) {
        float reveal_age = pulse_age - distance_from_pulse / pulse_speed;
        if (reveal_age >= 0.0) {
            visibility = 1.0 - smoothstep(reveal_duration * 0.55, reveal_duration, reveal_age);
        }
    }
    float distance_from_player = length((SCREEN_UV - player_center) * viewport_size);
    visibility = max(visibility, 1.0 - smoothstep(player_safe_radius * 0.65, player_safe_radius, distance_from_player));
    COLOR = vec4(0.0, 0.0, 0.0, 1.0 - visibility);
}