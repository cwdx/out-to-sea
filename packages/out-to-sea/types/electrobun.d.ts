/**
 * The part of Electrobun this app calls, for a checkout without its devkit (`.hutch`, which only a Mac build fetches).
 * tsconfig's `paths` tries the devkit first, so a Mac still checks against the real types.
 */
import type { Pointer } from "bun:ffi"

type Side = { requests: object; messages: object }
type Schema = { bun: Side; webview: Side }
type Call<R> = R extends { params: infer P; response: infer A } ? { params: P; response: A } : never
type Handlers<S extends Side> = {
  requests?: { [K in keyof S["requests"]]?: (params: Call<S["requests"][K]>["params"]) => Call<S["requests"][K]>["response"] | Promise<Call<S["requests"][K]>["response"]> }
  messages?: { [K in keyof S["messages"]]?: (payload: S["messages"][K]) => void }
}
type Remote<S extends Side> = {
  send: { [K in keyof S["messages"]]: (payload: S["messages"][K]) => void }
  request: { [K in keyof S["requests"]]: (params: Call<S["requests"][K]>["params"]) => Promise<Call<S["requests"][K]>["response"]> }
}
type Rect = { x: number; y: number; width: number; height: number }
type Display = { bounds: Rect; workArea: Rect; isPrimary: boolean }

export type RPCSchema<S extends Side> = S
export type ElectrobunConfig = { app: { name: string; identifier: string; version: string }; runtime?: object; release?: object; build?: object }

export const BrowserView: { defineRPC: <S extends Schema>(options: { maxRequestTime?: number; handlers: Handlers<S["bun"]> }) => Remote<S["webview"]> }
export const Electroview: {
  new (options: { rpc: object }): object
  defineRPC: <S extends Schema>(options: { maxRequestTime?: number; handlers: Handlers<S["webview"]> }) => Remote<S["bun"]>
}
export class BrowserWindow {
  constructor(options: { title: string; url: string; frame: Rect; titleBarStyle?: "hidden"; transparent?: boolean; hidden?: boolean; rpc?: object })
  ptr: Pointer
  on(event: "close" | "blur" | "resize", handler: () => void): void
  getFrame(): Rect
  setFrame(x: number, y: number, width: number, height: number): void
  getSize(): { width: number; height: number }
  setSize(width: number, height: number): void
  setPosition(x: number, y: number): void
  setAlwaysOnTop(on: boolean): void
  setVisibleOnAllWorkspaces(on: boolean): void
  isVisible(): boolean
  activate(): void
  show(): void
  hide(): void
  close(): void
}
export class Tray {
  constructor(options: { title: string; image: string; template: boolean; width: number; height: number })
  title: string
  setTitle(title: string): void
  getBounds(): Rect
  on(event: "tray-clicked", handler: () => void): void
}
export const GlobalShortcut: { register: (keys: string, handler: () => void) => boolean; unregister: (keys: string) => boolean }
export const Screen: { getAllDisplays: () => Display[]; getPrimaryDisplay: () => Display; getCursorScreenPoint: () => { x: number; y: number } }
export const Updater: {
  localInfo: { version: () => Promise<string> }
  checkForUpdate: () => Promise<{ updateAvailable: boolean; error?: string }>
  downloadUpdate: () => Promise<void>
  updateInfo: () => { updateReady: boolean }
  applyUpdate: () => Promise<void>
}
export const Utils: { quit: () => void; setDockIconVisible: (on: boolean) => void }
