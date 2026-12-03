/* The EGA Sequencer and Graphics Controller ports, registers and register values. */
export namespace Ega {
	/** Sequencer address register (select which reg) */
	export const SEQ_ADDR_PORT = 0x3c4;
	/** Sequencer data register (value for selected reg) */
	export const SEQ_DATA_PORT = 0x3c5;
	/** Sequencer reg 2 = Map Mask (which planes writes hit) */
	export const SEQ_MAP_MASK_REG = 2;
	/** Map Mask = enable all 4 planes (0000_1111) */
	export const MAP_MASK_ALL_PLANES = 0xf;
	/** Graphics Controller address register */
	export const GC_ADDR_PORT = 0x3ce;
	/** Graphics Controller data register */
	export const GC_DATA_PORT = 0x3cf;
	/** GC reg 5 = Mode register */
	export const GC_MODE_REG = 5;
	/** write-mode 0: normal (restore after a latch copy) */
	export const GC_WRITE_MODE_0 = 0;
}
