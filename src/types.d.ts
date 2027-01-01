import type { i18n } from "i18next";
import type { CanvasNode, TFile } from "obsidian";

export type ImageType = string | TFile;

export interface ElectronWindow extends Window {
    WEBVIEW_SERVER_URL: string;
}

export interface CanvasNodeWithUrl extends CanvasNode {
    url?: string;
    filePath?: string;
}

declare global {
    const i18next: i18n;
}
