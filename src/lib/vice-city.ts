export type ViceCityOptions = {
	size?: number;
	tintIntensity?: number;
	contrast?: number;
	palmOpacity?: number;
	showPalms?: boolean;
	palmImage?: HTMLImageElement | HTMLCanvasElement | null;
};

function drawCover(
	ctx: CanvasRenderingContext2D,
	image: HTMLImageElement,
	size: number,
) {
	const scale = Math.max(size / image.width, size / image.height);
	const w = image.width * scale;
	const h = image.height * scale;
	const x = (size - w) / 2;
	const y = (size - h) / 2;
	ctx.drawImage(image, x, y, w, h);
}

export function renderViceCity(
	canvas: HTMLCanvasElement,
	image: HTMLImageElement,
	opts: ViceCityOptions = {},
) {
	const {
		size = 512,
		tintIntensity = 0.85,
		contrast = 1.15,
		palmOpacity = 0.9,
		showPalms = true,
		palmImage = null,
	} = opts;

	canvas.width = size;
	canvas.height = size;

	const ctx = canvas.getContext("2d");
	if (!ctx) return;

	ctx.clearRect(0, 0, size, size);

	ctx.save();
	ctx.filter = `grayscale(1) contrast(${contrast}) brightness(1.05)`;
	drawCover(ctx, image, size);
	ctx.restore();

	ctx.save();
	ctx.globalAlpha = tintIntensity;

	ctx.globalCompositeOperation = "multiply";
	const shadowGrad = ctx.createLinearGradient(0, 0, size, size);
	shadowGrad.addColorStop(0, "#ff2d9b");
	shadowGrad.addColorStop(1, "#3ba7ff");
	ctx.fillStyle = shadowGrad;
	ctx.fillRect(0, 0, size, size);

	ctx.globalCompositeOperation = "screen";
	const highlightGrad = ctx.createLinearGradient(0, 0, size, size);
	highlightGrad.addColorStop(0, "#1a2b6b");
	highlightGrad.addColorStop(1, "#ff4fbf");
	ctx.fillStyle = highlightGrad;
	ctx.fillRect(0, 0, size, size);

	ctx.restore();

	if (showPalms && palmImage) {
		ctx.save();
		ctx.globalAlpha = palmOpacity;
		ctx.globalCompositeOperation = "source-over";
		ctx.drawImage(palmImage, 0, 0, size, size);
		ctx.restore();
	}
}
