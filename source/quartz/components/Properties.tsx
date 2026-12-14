
import {
    QuartzComponent,
    QuartzComponentConstructor,
    QuartzComponentProps,
} from "./types"

import { resolveRelative, simplifySlug, FullSlug } from "../util/path"
import { tagIcons } from "../util/tagIcons"

const Properties: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
    const frontmatter: Record<string, any> = fileData.frontmatter ?? {}

    const properties = Object.entries(frontmatter).filter(
        ([key, value]) =>
            ![
                "tags",
                "title",
                "flair",
                "class",
                "propertytiles",
                "threat",
                "armament",
                "shield",
                "engagement range",
                "sos range",
                "size",
            ].includes(key.toLowerCase()) &&
            value != null,
    )

    if (properties.length === 0) return null

    const normalize = (value: string) =>
        value
            .replace(/\\/g, "/")
            .replace(/\.md$/i, "")
            .split("/")
            .map((segment) => segment.trim().replace(/\s+/g, "-").toLowerCase())
            .join("/")

    const findTarget = (target: string) => {
        const normalizedTarget = normalize(target)
        const currentPath = normalize(fileData.slug!).split("/")

        currentPath.pop()

        for (let depth = currentPath.length; depth >= 0; depth--) {
            const folderPath = [
                ...currentPath.slice(0, depth),
                normalizedTarget,
            ].join("/")

            const candidates = [
                folderPath,
                `${folderPath}/${normalizedTarget}`,
                `${folderPath}/index`,
            ]

            const match = allFiles.find((file) =>
                candidates.includes(normalize(file.slug!)),
            )

            if (match) return match
        }

        const suffixMatch = allFiles.find((file) => {
            const slug = normalize(file.slug!)
            return (
                slug.endsWith("/" + normalizedTarget) ||
                slug.endsWith("/" + normalizedTarget + "/" + normalizedTarget)
            )
        })

        if (suffixMatch) return suffixMatch

        if (!normalizedTarget.includes("/")) {
            return allFiles.find(
                (file) =>
                    normalize(file.slug!).split("/").at(-1) === normalizedTarget,
            )
        }

        return undefined
    }

    const renderSpawnLocations = (value: unknown) => {
        const locations = Array.isArray(value) ? value : [value]

        return (
            <span class="spawn-location-icons">
                {locations.map((item, index) => {
                    const label = String(item).trim()
                    const iconKey = label
                        .replace(/^\[\[/, "")
                        .replace(/\]\]$/, "")
                        .split("|")[0]
                        .trim()
                        .toLowerCase()
                        .replace(/\s+/g, "_")

                    const Icon = tagIcons[iconKey]

                    return (
                        <span
                            key={index}
                            class="spawn-location-icon"
                        >
                            {Icon ? (
                                <>
                                    <Icon size={28} strokeWidth={1.7} />
                                    <span class="spawn-location-tooltip">{label}</span>
                                </>
                            ) : (
                                renderValue(item)
                            )}
                        </span>
                    )
                })}
            </span>
        )
    }

    const renderValue = (value: unknown): any => {
        if (Array.isArray(value)) {
            return value.map((item, index) => (
                <span key={index}>
                    {index > 0 && ", "}
                    {renderValue(item)}
                </span>
            ))
        }

        if (typeof value === "string") {
            const parts = value.split(/(\[\[[^\]]+\]\])/g)

            return parts.map((part, index) => {
                const match = part.match(/^\[\[([^\]|]+)(?:\|([^\]]+))?\]\]$/)

                if (!match) {
                    return (
                        <span key={index} class="property-plain-text">
                            {part}
                        </span>
                    )
                }

                const target = match[1].trim()
                const display = (match[2] ?? target).trim()
                const targetFile = findTarget(target)

                const targetSlug = targetFile
                    ? simplifySlug(targetFile.slug!)
                    : simplifySlug(target as FullSlug)

                return (
                    <a
                        key={index}
                        href={resolveRelative(fileData.slug! as FullSlug, targetSlug)}
                        class="internal"
                    >
                        {display}
                    </a>
                )
            })
        }

        if (value && typeof value === "object") {
            return (
                <span class="property-plain-text">
                    {JSON.stringify(value)}
                </span>
            )
        }

        return (
            <span class="property-plain-text">
                {String(value ?? "")}
            </span>
        )
    }

    return (
        <aside class="note-properties">
            <h3>Properties</h3>
            <dl>
                {properties.map(([key, value]) => (
                    <div class="property-row" key={key}>
                        <dt>{key}</dt>
                        <dd>
                            {key.toLowerCase() === "spawn location"
                                ? renderSpawnLocations(value)
                                : renderValue(value)}
                        </dd>
                    </div>
                ))}
            </dl>
        </aside>
    )
}

export default (() => Properties) satisfies QuartzComponentConstructor
