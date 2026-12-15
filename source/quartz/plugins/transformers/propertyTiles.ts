
import { h } from "preact"
import renderToString from "preact-render-to-string"
import { Root } from "mdast"
import { SKIP, visit } from "unist-util-visit"

import { QuartzTransformerPlugin } from "../types"
import { tagIcons } from "../../util/tagIcons"
import { propertyTileDefinitions } from "../../util/propertyTileDefinitions"

function renderPropertyTiles(frontmatter: Record<string, any>): string {
    const tiles = Object.entries(propertyTileDefinitions).flatMap(
        ([property, definition]) => {
            const actualKey = Object.keys(frontmatter).find(
                (key) => key.toLowerCase() === property.toLowerCase(),
            )

            if (!actualKey) return []

            const rawValue = frontmatter[actualKey]

            if (rawValue == null || typeof rawValue === "object") return []

            const value = String(rawValue).trim()
            const displayValue = value.split("_")[0].trim()

            const matchingValue = Object.entries(definition.values).find(
                ([definedValue]) =>
                    definedValue.toLowerCase() === value.toLowerCase(),
            )

            if (!matchingValue) return []

            return [{
                property,
                value: displayValue,
                description: matchingValue[1].description,
            }]
        },
    )

    if (tiles.length === 0) return ""

    const escapeHtml = (value: string) =>
        value.replace(/[&<>"']/g, (char) => {
            const entities: Record<string, string> = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            }
            return entities[char]
        })

    const tileHtml = tiles.map((tile) => {
        const iconKey = tile.property.toLowerCase().replace(/\s+/g, "_")
        const Icon = tagIcons[iconKey]

        const iconHtml = Icon
            ? renderToString(
                h(Icon, {
                    class: "property-tile-icon",
                    size: 42,
                    strokeWidth: 1.5,
                }),
            )
            : ""

        return `
      <div class="property-tile">
        <div class="property-tile-main">
          ${iconHtml}
          <div class="property-tile-content">
            <div class="property-tile-title">
              ${escapeHtml(tile.property)}
            </div>
            <div class="property-tile-value">
              ${escapeHtml(tile.value)}
            </div>
          </div>
        </div>
        <p class="property-tile-description">
          ${escapeHtml(tile.description)}
        </p>
      </div>
    `
    }).join("")

    return `<section class="property-tiles">${tileHtml}</section>`
}

export const PropertyTiles: QuartzTransformerPlugin = () => ({
    name: "PropertyTiles",

    markdownPlugins() {
        return [
            () => (tree: Root, file) => {
                const frontmatter = (
                    file.data.frontmatter ?? {}
                ) as Record<string, any>

                visit(tree, "blockquote", (node, index, parent) => {
                    if (!parent || index === undefined) return

                    const properties = (
                        node as typeof node & {
                            data?: {
                                hProperties?: {
                                    className?: string
                                }
                            }
                        }
                    ).data?.hProperties

                    const classNames = properties?.className

                    if (
                        typeof classNames !== "string" ||
                        !classNames.split(" ").includes("property-tiles")
                    ) {
                        return
                    }

                    const html = renderPropertyTiles(frontmatter)

                    if (html) {
                        parent.children.splice(index, 1, {
                            type: "html",
                            value: html,
                        })
                    } else {
                        parent.children.splice(index, 1)
                    }

                    return SKIP
                })
            },
        ]
    },
})
