
import {
    QuartzComponent,
    QuartzComponentConstructor,
    QuartzComponentProps,
} from "./types"

import { tagIcons } from "../util/tagIcons"
import { resolveRelative } from "../util/path"

const ArticleTitle: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
    const title =
        fileData.frontmatter?.Title ?? fileData.frontmatter?.title
    const className = fileData.frontmatter?.Class
    const tags = fileData.frontmatter?.tags ?? []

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
