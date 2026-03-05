const placeContextSnapshotButton = document.querySelector("#placeContext").querySelector("menu").appendChild(document.createElement("li")).appendChild(document.createElement("button"));

([placeContextSnapshotButton.type, placeContextSnapshotButton.id, placeContextSnapshotButton.textContent, placeContextSnapshotButton.onclick] = ["button", "placeContextSnapshotButton", "Take a snapshot", () => {
	document.querySelector("#canvas").toBlob((blob) => {
		const snapshot = URL.createObjectURL(blob);
		
		window.open(snapshot).onunload = () => URL.revokeObjectURL(snapshot);
	});
}]);