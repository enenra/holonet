export interface PropertyTileDefinition {
    values: Record<
        string,
        {
            description: string
        }
    >
}

export const propertyTileDefinitions: Record<string, PropertyTileDefinition> = {
    "Threat": {
        values: {
            "Very Low_Scout": {
                description: "Flies on a predetermined course and scans the area periodically. If it detects an enemy it will approach to investigate. Poses barely any threat in combat.",
            },
            "Very Low_Raider": {
                description: "Actively searches for enemies. Poses barely any threat in combat.",
            },
            "Low_Raider": {
                description: "Actively searches for enemies. Poses some threat in combat.",
            },
            "Very Low_OnCourse": {
                description: "Stays its course and only engages when enemies are detected within its engagement range. Poses barely any threat in combat.",
            },
            "Low_OnCourse": {
                description: "Stays its course and only engages when enemies are detected within its engagement range. Poses some threat in combat.",
            },
            "Medium_OnCourse": {
                description: "Stays its course and only engages when enemies are detected within its engagement range. Poses a threat in combat.",
            },
            "Very Low_Seeking": {
                description: "Flies a search pattern in an area and engages any enemies that enter its engagement range. Poses barely any threat in combat.",
            },
            "Low_Seeking": {
                description: "Flies a search pattern in an area and engages any enemies that enter its engagement range. Poses some threat in combat.",
            },
            "Medium_Seeking": {
                description: "Flies a search pattern in an area and engages any enemies that enter its engagement range. Poses a threat in combat.",
            },
        },
    },

    "Armament": {
        values: {
            "Light": {
                description: "This encounter is only lightly armed.",
            },
            "Medium": {
                description: "Decently armed for its size.",
            },
            "Heavy": {
                description: "Heavily armed for an encounter of its size. Caution advised.",
            },
        },
    },

    "Shield": {
        values: {
            "None": {
                description: "This encounter possesses no shield generator at all.",
            },
            "Low": {
                description: "Not well-shielded for its size.",
            },
            "Medium": {
                description: "asd",
            },
            "High": {
                description: "Possesses powerful shielding backed by strong power generation for an encounter of its size.",
            },
        },
    },

    "Engagement Range": {
        values: {
            "1000m": {
                description: "A small engagement range. Will hardly ever engage in combat unless actively approached first.",
            },
            "1500m": {
                description: "Attempts to avoid combat by only engaging an enemy if they enter its reduced engagement range.",
            },
            "2000m": {
                description: "The standard engagement range for combat encounters.",
            },
            "15000m": {
                description: "Will engage at maximum range. If you can see it, you are within its engagement range.",
            },
        },
    },

    "SOS Range": {
        values: {
            "5000m": {
                description: "The encounter will request help from other encounters of its faction within this range.",
            },
        },
    },

    "Size": {
        values: {
            "Very Small": {
                description: "A very small encounter.",
            },
            "Small": {
                description: "A relatively small encounter.",
            },
            "Medium": {
                description: "An encounter considered to be of medium size.",
            },
            "Large": {
                description: "asd",
            },
        },
    },
}