// src/resolver.ts
var e = [
	"HButton",
	"HCardTitle",
	"HCenterLabel",
	"HChartCard",
	"HColumn",
	"HContainer",
	"HDateTime",
	"HDivider",
	"HDialog",
	"HDuration",
	"HIconButton",
	"HIconSelect",
	"HFieldLabel",
	"HTreeField",
	"HLabel",
	"HListItem",
	"HLoading",
	"HPagination",
	"HRow",
	"HSelect",
	"HSwitch",
	"HTextField",
	"HLabelItem",
	"HVisibilityButton"
];
function t() {
	return {
		type: "component",
		resolve: (t) => {
			if (t.startsWith("H") && function(t) {
				return e.includes(t);
			}(t)) {
				let e = t, n = ["@herodotus-cloud/components/style.css"];
				return {
					name: e,
					from: "@herodotus-cloud/components",
					sideEffects: n.length > 0 ? n : void 0
				};
			}
		}
	};
}
export { t as HerodotusComponentResolver, t as default };
