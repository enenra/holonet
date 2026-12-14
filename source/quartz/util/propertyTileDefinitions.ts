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
            "Passive": {
                description: "asd",
            },
            "On Course": {
                description: "Stays its course and only engages when enemies approach to within its engagement range.",
            },
            "Seeking": {
                description: "asd",
            },
        },
    },

    "Armament": {
        values: {
            "Light": {
                description: "asd",
            },
            "Medium": {
                description: "Decently armed for a ship its size.",
            },
            "Heavy": {
                description: "asd",
            },
        },
    },

    "Shield": {
        values: {
            "Low": {
                description: "Not well-shielded for a ship of its size.",
            },
            "Medium": {
                description: "asd",
            },
            "High": {
                description: "asd",
            },
        },
    },

    "Engagement Range": {
        values: {
            "1000m": {
                description: "If an enemy approaches within this range, the encounter will engage in combat.",
            },
        },
    },

    "SOS Range": {
        values: {
            "5000m": {
                description: "The encounter will request help from other ships of its faction within this range.",
            },
        },
    },

    "Size": {
        values: {
            "Very Small": {
                description: "asd",
            },
            "Small": {
                description: "A relatively small encounter.",
            },
            "Medium": {
                description: "asd",
            },
            "Large": {
                description: "asd",
            },
        },
    },
}