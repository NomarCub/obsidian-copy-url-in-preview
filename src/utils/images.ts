import { Notice, TFile } from "obsidian";
import type { ImageType } from "../types.d.ts";
import { copyBlobToClipboard, resolveImage } from "./blob.ts";

export function isImageFile(path: string): boolean {
    const imageFileExtensions = ["avif", "bmp", "gif", "jpg", "jpeg", "png", "svg", "webp", "heic"];
    path = path.toLowerCase();
    return imageFileExtensions.some((ext) => path.endsWith(`.${ext}`));
}

export async function copyImageToClipboard(image: ImageType): Promise<void> {
    const timeout = 1_800;
    const isExternal = typeof image === "string";

    // Only show notice on external images (because they can take a long time)
    if (await resolveImage(image, copyBlobToClipboard)) {
        if (isExternal) {
            new Notice(i18next.t("interface.copied_generic"), timeout);
        }
    } else {
        if (isExternal) {
            new Notice(i18next.t("Failed to copy image to clipboard"), timeout);
        }
    }
}
