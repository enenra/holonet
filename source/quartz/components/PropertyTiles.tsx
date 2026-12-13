import {
    QuartzComponent,
    QuartzComponentConstructor,
    QuartzComponentProps,
} from "./types"

import { tagIcons } from "../util/tagIcons"

interface PropertyTile {
    property: string
    icon?: string
    description?: string
}

const PropertyTiles: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
    const frontmatter: Record<string, any> = fileData.frontmatter ?? {}

    const tiles = frontmatter.PropertyTiles as PropertyTile[] | undefined

    if (!Array.isArray(tiles) || tiles.length === 0) {
        return null
    }

    const renderValue = (value: unknown): string => {
        if (Array.isArray(value)) {
            return value.map(renderValue).join(", ")
        }

        if (value && typeof value === "object") {
            return JSON.stringify(value)
        }

        return String(value ?? "")
    }

    const validTiles = tiles.filter(
        (tile) =>
            tile &&
            typeof tile.property === "string" &&
            Object.prototype.hasOwnProperty.call(frontmatter, tile.property) &&
            frontmatter[tile.property] != null,
    )

    if (validTiles.length === 0) {
        return null
    }

    return (
        <section class="property-tiles">
            {validTiles.map((tile) => {
                const Icon =
                    typeof tile.icon === "string"
                        ? tagIcons[tile.icon.toLowerCase()]
                        : null

                const value = frontmatter[tile.property]

                return (
                    <div class="property-tile" key={tile.property}>
                        <div class="property-tile-header">
                            {Icon && (
                                <Icon
                                    class="property-tile-icon"
                                    size={22}
                                    strokeWidth={1.7}
                                />
                            )}

                            <h3 class="property-tile-title">
                                {tile.property}
                            </h3>
                        </div>

                        <div class="property-tile-value">
                            {renderValue(value)}
                        </div>

                        {tile.description && (
                            <p class="property-tile-description">
                                {tile.description}
                            </p>
                        )}
                    </div>
                )
            })}
        </section>
    )
}

export default (() => PropertyTiles) satisfies QuartzComponentConstructor