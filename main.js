function placeContextAddButton(id, textContent, onclick) {
	const btn = document.querySelector("#placeContext menu").appendChild(document.createElement("li")).appendChild(document.createElement("button"));

	[btn.type, btn.id, btn.textContent, btn.onclick] = ["button", id, textContent, onclick];
}

placeContextAddButton("placeContextOpenImageInNewTab", "Open image in new tab", () => {
	document.querySelector("#canvas").toBlob((blob) => {
		const snapshot = URL.createObjectURL(blob),
			snapshotWindow = window.open(snapshot),
			snapshotInterval = setInterval(() => {
				if (snapshotWindow.closed) {
					clearInterval(snapshotInterval);

					URL.revokeObjectURL(snapshot);
				}
			}, 10000);
	});
});
placeContextAddButton("placeContextSaveImageAsButton", "Save image as...", () => {
	document.querySelector("#canvas").toBlob((blob) => {
		const snapshot = URL.createObjectURL(blob),
			a = document.createElement("a");

		a.download = "";
		a.href = snapshot;

		a.click();

		URL.revokeObjectURL(snapshot);
	});
});
placeContextAddButton("placeContextCopyImageButton", "Copy image", () => document.querySelector("#canvas").toBlob((blob) => navigator.clipboard.write([new ClipboardItem({[blob.type]: blob})])));