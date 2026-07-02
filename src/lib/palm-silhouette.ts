
function hexToRgb(hex: string): [number, number, number] {
	const n = Number.parseInt(hex.replace("#", ""), 16);
	return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function loadImage(src: string): Promise<HTMLImageElement> {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.crossOrigin = "anonymous";
		img.onload = () => resolve(img);
		img.onerror = reject;
		img.src = src;
	});
}

export async function loadPalmOverlay(
	size = 512,
	color = "#2b0f4a",
	src = "/palms.png",
): Promise<HTMLCanvasElement> {
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d");
	if (!ctx) return canvas;

	const img = await loadImage(src);
	ctx.drawImage(img, 0, 0, size, size);
	const data = ctx.getImageData(0, 0, size, size);
	const px = data.data;
	const [r, g, b] = hexToRgb(color);
	for (let i = 0; i < px.length; i += 4) {
		px[i] = r;
		px[i + 1] = g;
		px[i + 2] = b;
	}
	ctx.putImageData(data, 0, 0);
	return canvas;
}
