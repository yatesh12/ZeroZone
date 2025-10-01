import React, { useState, useEffect, createContext, useContext } from "react";
import { Accelerometer } from "expo-sensors";

export const StepContext = createContext();

export const StepProvider = ({ children }) => {
    const [steps, setSteps] = useState(0);
    const [lastY, setLastY] = useState(0);
    const [lastTimestamp, setLastTimestamp] = useState(0);

    useEffect(() => {
        let subscription;

        const initializeAccelerometer = async () => {
            const isAvailable = await Accelerometer.isAvailableAsync();
            if (!isAvailable) {
                console.log("Accelerometer not available for this device");
                return;
            }

            Accelerometer.setUpdateInterval(100);

            subscription = Accelerometer.addListener(({ y }) => {
                const threshold = 0.3;
                const timestamp = new Date().getTime();

                if (
                    Math.abs(y - lastY) > threshold &&
                    (timestamp - lastTimestamp > 500)
                ) {
                    setLastY(y);
                    setLastTimestamp(timestamp);
                    setSteps((prevSteps) => prevSteps + 1);
                }
            });
        };

        initializeAccelerometer();

        return () => {
            if (subscription) {
                subscription.remove();
            }
        };
    }, [lastY, lastTimestamp]);

    return (
        <StepContext.Provider value={{ steps, setSteps }}>
            {children}
        </StepContext.Provider>
    );
};

export const useSteps = () => {
    const context = useContext(StepContext);
    if (context === undefined) {
        throw new Error('useSteps must be used within a StepProvider');
    }
    return context;
};

