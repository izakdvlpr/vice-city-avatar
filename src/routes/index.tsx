import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { loadPalmOverlay } from "#/lib/palm-silhouette";
import { renderViceCity } from "#/lib/vice-city";

const CANVAS_SIZE = 512;

const SEO_TITLE = "Vice City Avatar - Neon Photo Editor";
const SEO_DESCRIPTION =
	"Create a neon Vice City avatar from your photo with pink and cyan tint, palm silhouettes, contrast controls, and PNG export.";

export const Route = createFileRoute("/")({
	component: Home,
	head: () => ({
		meta: [
			{ title: SEO_TITLE },
			{ name: "description", content: SEO_DESCRIPTION },
			{
				name: "keywords",
				content:
					"Vice City avatar, neon avatar maker, photo editor, GTA style avatar, profile picture generator",
			},
			{ name: "robots", content: "index, follow" },
			{ name: "application-name", content: "Vice City Avatar" },
			{ name: "theme-color", content: "#ec4899" },
			{ property: "og:type", content: "website" },
			{ property: "og:site_name", content: "Vice City Avatar" },
			{ property: "og:title", content: SEO_TITLE },
			{
				property: "og:description",
				content:
					"Turn any photo into a neon Vice City style avatar with palms, tint controls, and instant PNG download.",
			},
			{ property: "og:image", content: "/vice-city-avatar-logo.png" },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: SEO_TITLE },
			{
				name: "twitter:description",
				content:
					"Create a neon Vice City style avatar from your photo and download it as a PNG.",
			},
			{ name: "twitter:image", content: "/vice-city-avatar-logo.png" },
			{
				"script:ld+json": {
					"@context": "https://schema.org",
					"@type": "WebApplication",
					name: "Vice City Avatar",
					applicationCategory: "MultimediaApplication",
					operatingSystem: "Any",
					description: SEO_DESCRIPTION,
					offers: {
						"@type": "Offer",
						price: "0",
						priceCurrency: "USD",
					},
				},
			},
		],
	}),
});

function Home() {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const [image, setImage] = useState<HTMLImageElement | null>(null);
	const [palmImage, setPalmImage] = useState<HTMLCanvasElement | null>(null);
	const [dragging, setDragging] = useState(false);

	const [tintIntensity, setTintIntensity] = useState(0.85);
	const [contrast, setContrast] = useState(1.15);
	const [palmOpacity, setPalmOpacity] = useState(0.9);
	const [showPalms, setShowPalms] = useState(true);

	useEffect(() => {
		loadPalmOverlay(CANVAS_SIZE, "#2b0f4a").then(setPalmImage);
	}, []);

	const loadFile = useCallback((file: File) => {
		if (!file.type.startsWith("image/")) return;

		const url = URL.createObjectURL(file);
		const img = new Image();

		img.onload = () => {
			setImage(img);

			URL.revokeObjectURL(url);
		};

		img.src = url;
	}, []);

	const onFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];

		if (file) loadFile(file);
	};

	const onDrop = (e: React.DragEvent) => {
		e.preventDefault();

		setDragging(false);

		const file = e.dataTransfer.files?.[0];

		if (file) loadFile(file);
	};

	useEffect(() => {
		const canvas = canvasRef.current;

		if (!canvas || !image) return;

		renderViceCity(canvas, image, {
			size: CANVAS_SIZE,
			tintIntensity,
			contrast,
			palmOpacity,
			showPalms,
			palmImage,
		});
	}, [image, palmImage, tintIntensity, contrast, palmOpacity, showPalms]);

	const download = () => {
		const canvas = canvasRef.current;
		if (!canvas || !image) return;
		canvas.toBlob((blob) => {
			if (!blob) return;
			const url = URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = "vice-city-avatar.png";
			a.click();
			URL.revokeObjectURL(url);
		}, "image/png");
	};

	return (
		<main className="min-h-screen text-white flex flex-col items-center px-4 py-10 gap-8">
			<header className="text-center flex items-center flex-col">
				<img
					src="/vice-city-avatar-logo.png"
					alt="Vice City Avatar"
					className="w-full max-w-[520px] h-[185px] object-cover"
				/>
				{/* <h1 className="text-4xl md:text-5xl font-black tracking-tight vice-title">
					VICE CITY AVATAR
				</h1> */}
				<p className="w-[620px] text-center text-white/70 text-3xl">
					Create a neon Vice City style avatar from your photo with palm
					silhouettes, vivid tint controls, and instant PNG export.
				</p>
			</header>

			<section
				aria-labelledby="avatar-editor-title"
				className="w-full max-w-4xl grid gap-8 md:grid-cols-[1fr_320px]"
			>
				<div className="flex flex-col gap-4">
					{image ? (
						<canvas
							ref={canvasRef}
							role="img"
							aria-label="Generated neon Vice City style avatar preview"
							className="w-full aspect-square rounded-2xl shadow-2xl bg-black/30"
						>
							Generated neon Vice City style avatar preview.
						</canvas>
					) : (
						<label
							onDragOver={(e) => {
								e.preventDefault();
								setDragging(true);
							}}
							onDragLeave={() => setDragging(false)}
							onDrop={onDrop}
							className={`aspect-square rounded-2xl border-2 border-dashed flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
								dragging
									? "border-pink-400 bg-pink-500/10"
									: "border-white/30 hover:border-white/60 bg-white/5"
							}`}
						>
							<input
								type="file"
								accept="image/*"
								onChange={onFileInput}
								className="hidden"
							/>
							<span className="text-lg font-semibold">Drag an image here</span>
							<span className="text-white/60 text-sm mt-1">
								or click to choose one
							</span>
						</label>
					)}

					{image && (
						<div className="flex gap-3">
							<label className="flex-1 text-center px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer font-semibold transition-colors">
								<input
									type="file"
									accept="image/*"
									onChange={onFileInput}
									className="hidden"
								/>
								Change image
							</label>
							<button
								type="button"
								onClick={download}
								className="flex-1 px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-blue-500 hover:opacity-90 font-semibold transition-opacity"
							>
								Download PNG
							</button>
						</div>
					)}
				</div>

				<aside
					aria-labelledby="avatar-adjustments-title"
					className="flex flex-col gap-5 p-5 rounded-2xl bg-white/5 border border-white/10 h-fit"
				>
					<h2 id="avatar-adjustments-title" className="font-bold text-lg">
						Adjustments
					</h2>

					<Slider
						label="Tint intensity"
						min={0}
						max={1}
						step={0.01}
						value={tintIntensity}
						onChange={setTintIntensity}
						disabled={!image}
					/>
					<Slider
						label="Contrast"
						min={0.8}
						max={1.6}
						step={0.01}
						value={contrast}
						onChange={setContrast}
						disabled={!image}
					/>
					<Slider
						label="Palm opacity"
						min={0}
						max={1}
						step={0.01}
						value={palmOpacity}
						onChange={setPalmOpacity}
						disabled={!image || !showPalms}
					/>

					<label className="flex items-center justify-between gap-3 cursor-pointer">
						<span className="text-sm">Palms</span>
						<input
							type="checkbox"
							checked={showPalms}
							disabled={!image}
							onChange={(e) => setShowPalms(e.target.checked)}
							className="h-5 w-5 accent-pink-500"
						/>
					</label>
				</aside>
			</section>
		</main>
	);
}

type SliderProps = {
	label: string;
	min: number;
	max: number;
	step: number;
	value: number;
	onChange: (value: number) => void;
	disabled?: boolean;
};

function Slider({
	label,
	min,
	max,
	step,
	value,
	onChange,
	disabled,
}: SliderProps) {
	return (
		<label className={`flex flex-col gap-1 ${disabled ? "opacity-40" : ""}`}>
			<span className="text-sm flex justify-between">
				<span>{label}</span>
				<span className="text-white/50">{value.toFixed(2)}</span>
			</span>
			<input
				type="range"
				min={min}
				max={max}
				step={step}
				value={value}
				disabled={disabled}
				onChange={(e) => onChange(Number(e.target.value))}
				className="accent-pink-500"
			/>
		</label>
	);
}
