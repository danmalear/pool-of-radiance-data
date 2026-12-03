/* The display memory: the EGA framebuffer and the CGA and Tandy display banks. */
export namespace C_Video {
	/** visible EGA framebuffer (planar, mode 13) */
	export const EGA_VIDEO_SEG = 0xa000;
	/** CGA even rows / Tandy bank 0 */
	export const GFX_BANK0_SEG = 0xb800;
	/** CGA odd rows / Tandy bank 1 */
	export const GFX_BANK1_SEG = 0xba00;
	/** Tandy bank 2 */
	export const GFX_BANK2_SEG = 0xbc00;
	/** Tandy bank 3 */
	export const GFX_BANK3_SEG = 0xbe00;
}
