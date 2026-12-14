import {
    QuartzComponent,
    QuartzComponentConstructor,
    QuartzComponentProps,
} from "./types"

import { tagIcons } from "../util/tagIcons"
import { resolveRelative, simplifySlug, FullSlug } from "../util/path"

const ArticleTitle: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
    const frontmatter: Record<string, any> = fileData.frontmatter ?? {}

    const title =
        frontmatter.Title ?? frontmatter.title

    const className = frontmatter.Class
    const tags: string[] = frontmatter.tags ?? []

    if (!title || !fileData.slug) return null

    const matchingTag = Object.keys(tagIcons).find((iconTag) =>
        tags.some((noteTag) => noteTag.toLowerCase() === iconTag),
    )

    const TagIcon = matchingTag ? tagIcons[matchingTag] : null

    const isUnpublished = tags.some(
        (tag) => tag.toLowerCase() === "unpublished",
    )

    const hasHeaderImage = tags.some(
        (tag) => tag.toLowerCase() === "header_img",
    )

    const imageSlug = `${fileData.slug}.jpg` as typeof fileData.slug
    const imageUrl = resolveRelative(fileData.slug, imageSlug)

    // Find the Affiliation property, ignoring capitalization.
    const affiliationKey = Object.keys(frontmatter).find(
        (key) => key.toLowerCase() === "affiliation",
    )

    const affiliation = affiliationKey
        ? frontmatter[affiliationKey]
        : null

    // Extract the target from an Obsidian wikilink.
    const affiliationMatch =
        typeof affiliation === "string"
            ? affiliation.match(/^\[\[([^\]|]+)(?:\|([^\]]+))?\]\]$/)
            : null

    const affiliationTarget = affiliationMatch?.[1]?.trim()

    const normalize = (value: string) =>
        value
            .replace(/\\/g, "/")
            .replace(/\.md$/i, "")
            .split("/")
            .map((segment) =>
                segment.trim().replace(/\s+/g, "-").toLowerCase(),
            )
            .join("/")

    const findTarget = (target: string) => {
        const normalizedTarget = normalize(target)
        const currentPath = normalize(fileData.slug!).split("/")

        currentPath.pop()

        // Search current folder and parent folders, nearest first.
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

        // Try a vault-wide suffix match.
        const suffixMatch = allFiles.find((file) => {
            const slug = normalize(file.slug!)
            return (
                slug.endsWith("/" + normalizedTarget) ||
                slug.endsWith("/" + normalizedTarget + "/" + normalizedTarget)
            )
        })

        if (suffixMatch) return suffixMatch

        // Try matching a filename.
        if (!normalizedTarget.includes("/")) {
            return allFiles.find(
                (file) =>
                    normalize(file.slug!).split("/").at(-1) === normalizedTarget,
            )
        }

        return undefined
    }

    const affiliationFile =
        hasHeaderImage && affiliationTarget
            ? findTarget(affiliationTarget)
            : undefined

    const logoSlug = affiliationFile
        ? `${affiliationFile.slug}.png` as FullSlug
        : undefined

    const logoUrl = logoSlug
        ? resolveRelative(fileData.slug as FullSlug, logoSlug)
        : undefined

    const affiliationUrl = affiliationFile
        ? resolveRelative(
            fileData.slug,
            affiliationFile.slug!,
        )
        : undefined

    return (
        <>
            {isUnpublished && (
                <div class="unpublished-stripe" aria-label="Unpublished" />
            )}

            <div class={`article-title-hero ${hasHeaderImage ? "" : "no-image"}`}>
                {hasHeaderImage && (
                    <img
                        class="article-title-background"
                        src={imageUrl}
                        alt=""
                        loading="eager"
                    />
                )}

                {logoUrl && affiliationUrl && (
                    <a
                        class="article-title-logo-link"
                        href={affiliationUrl}
                        aria-label={`View ${affiliationMatch?.[2] ?? affiliationTarget}`}
                    >
                        <img
                            class="article-title-logo"
                            src={logoUrl}
                            alt={affiliationMatch?.[2] ?? affiliationTarget ?? "Affiliation logo"}
                            loading="eager"
                        />
                    </a>
                )}

                <div class="article-title-text">
                    <h1 class={`article-title ${hasHeaderImage ? "has-background" : ""}`}>
                        {TagIcon && <TagIcon size={28} strokeWidth={1.5} />}
                        {title}
                    </h1>

                    {className && (
                        <div class="article-title-class">
                            {className}
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default (() => ArticleTitle) satisfies QuartzComponentConstructor