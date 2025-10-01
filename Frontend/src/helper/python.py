import numpy as np
from scipy.signal import find_peaks

def detect_steps(accelerometer_data, threshold=0.1, prominence=0.05):
    """
    Detects steps from accelerometer data using peak detection.

    Args:
        accelerometer_data: 1D array of accelerometer data (e.g., z-axis values).
        threshold: Minimum amplitude for a peak to be considered a step.
        prominence: Minimum prominence of a peak to be considered a step.

    Returns:
        A list of indices corresponding to detected step peaks.
    """

    peaks, _ = find_peaks(np.abs(accelerometer_data), height=threshold, prominence=prominence)
    return peaks

def calculate_distance(steps, stride_length):
    """
    Calculates distance traveled based on step count and stride length.

    Args:
        steps: Number of steps taken.
        stride_length: Average stride length in meters.

    Returns:
        Distance traveled in meters.
    """

    return steps * stride_length

def estimate_calories_burned(distance, weight, METs=80):
    """
    Estimates calories burned based on distance traveled, weight, and metabolic equivalent (METs).

    Args:
        distance: Distance traveled in meters.
        weight: User's weight in kilograms.
        METs: Metabolic equivalent of the activity (e.g., 80 for walking).

    Returns:
        Estimated calories burned.
    """

    calories_per_hour = (METs * 3.5 * weight) / 200
    hours_spent = distance / (walking_speed * 1000)  # Assuming walking speed in km/h
    calories_burned = calories_per_hour * hours_spent
    return calories_burned

# Example usage:
accelerometer_data = ...  # Replace with actual accelerometer data

# Detect steps
detected_steps = detect_steps(accelerometer_data)

# Calculate distance (assuming stride_length is known)
stride_length = 0.7  # Example value, replace with user's stride length
distance_meters = calculate_distance(len(detected_steps), stride_length)

# Estimate calories burned (assuming user_weight is known)
user_weight = 70  # Example value, replace with user's weight
calories_burned = estimate_calories_burned(distance_meters, user_weight)

print(f"Detected steps: {len(detected_steps)}")
print(f"Distance traveled: {distance_meters:.2f} meters")
print(f"Estimated calories burned: {calories_burned:.2f} calories")