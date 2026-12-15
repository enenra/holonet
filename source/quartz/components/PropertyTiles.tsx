import {
    QuartzComponent,
    QuartzComponentConstructor,
    QuartzComponentProps,
} from "./types"

import { tagIcons } from "../util/tagIcons"
import { propertyTileDefinitions } from "../util/propertyTileDefinitions"

const PropertyTiles: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
    const frontmatter: Record<string, any> = fileData.frontmatter ?? {}

    const tiles = Object.entries(propertyTileDefinitions).flatMap(
        ([property, definition]) => {
            // Find the property in the note, ignoring capitalization.
            const actualKey = Object.keys(frontmatter).find(
                (key) => key.toLowerCase() === property.toLowerCase(),
            )

            if (!actualKey) return []

            const rawValue = frontmatter[actualKey]

            if (
                rawValue == null ||
                typeof rawValue === "object"
            ) {
                return []
            }

            const value = String(rawValue).trim()

            // Find a matching predefined value, ignoring capitalization.
            const matchingValue = Object.entries(definition.values).find(
                ([definedValue]) =>
                    definedValue.toLowerCase() === value.toLowerCase(),
            )

            // Don't display a tile if the value isn't defined centrally.
            if (!matchingValue) return []

            return [{
                property,
                value,
                description: matchingValue[1].description,
            }]
        },
    )

    if (tiles.length === 0) return null

    return (
        <section class="property-tiles">
            {tiles.map((tile) => {
                const iconKey = tile.property
                    .toLowerCase()
                    .replace(/\s+/g, "_")

                const Icon = tagIcons[iconKey]

                return (
                    <div class="property-tile" key={tile.property}>
                        <div class="property-tile-main">
                            {Icon && (
                                <Icon
                                    class="property-tile-icon"
                                    size={42}
                                    strokeWidth={1.5}
                                />
                            )}

                            <div class="property-tile-content">
                                <div class="property-tile-title">
                                    {tile.property}
                                </div>

                                <div class="property-tile-value">
                                    {tile.value}
                                </div>
                            </div>
                        </div>

                        <p class="property-tile-description">
                            {tile.description}
                        </p>
                    </div>
                )
            })}
        </section>
    )
}

export default (() => PropertyTiles) satisfies QuartzComponentConstructor