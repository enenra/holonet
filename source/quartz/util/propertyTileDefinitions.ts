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
                description: "If an enemy approaches within this range, the encounter will engage in combat.",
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
                description: "asd",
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