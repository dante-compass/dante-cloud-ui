import { QBtn as T, QCard as F, QCardActions as L, QCardSection as R, QDialog as i, QDrawer as a, QExpansionItem as o, QHeader as s, QIcon as c, QInput as l, QLayout as u, QList as d, QPage as f, QPageContainer as p, QPopupEdit as m, QSeparator as h, QSpace as g, QTab as _, QTabPanel as v, QTabPanels as ee, QTable as te, QTabs as ne, QTd as re, QToolbar as ie, QToolbarTitle as ae, QTr as oe } from "quasar";
import { Fragment as se, computed as y, createBlock as b, createCommentVNode as ce, createElementBlock as x, createElementVNode as S, createSlots as le, createTextVNode as C, createVNode as w, defineComponent as e, mergeProps as ue, normalizeClass as de, normalizeStyle as et, onUnmounted as tt, openBlock as E, ref as D, renderList as nt, renderSlot as O, resolveComponent as k, resolveDynamicComponent as rt, shallowRef as A, toDisplayString as j, unref as M, watch as N, withCtx as P } from "vue";
import { defineStore as t, storeToRefs as it } from "pinia";
import { isEmpty as I, remove as at } from "lodash-es";
import { Swal as n, Swal as ot, toast as r, toast as st } from "@herodotus/core";
import { ElementUtils as ct, HRendererEngine as lt, HRendererForm as ut, WIDGET_DEFINITIONS as dt } from "@herodotus-cloud/form-engine";
import { HSwitch as z, HTextField as B } from "@herodotus-cloud/components";
import V from "vuedraggable";
// src/stores/canvas.ts
var H = t("FormDesignerCanvas", {
	state: () => ({
		isClosed: !1,
		canvasElements: [],
		sheet: {},
		selectedElement: {},
		id: "",
		name: "",
		activityName: ""
	}),
	getters: {
		isSelected(e) {
			return (t) => !I(e.selectedElement) && e.selectedElement.id ? e.selectedElement.config.renderKey === t : !1;
		},
		isEmptyCanvas: (e) => I(e.canvasElements),
		getElements: (e) => e.canvasElements,
		currentSchema() {
			return !I(this.selectedElement) && !I(this.selectedElement.schema) ? this.selectedElement.schema : {};
		},
		currentConfig() {
			return !I(this.selectedElement) && !I(this.selectedElement.config) ? this.selectedElement.config : {};
		},
		currentPanel() {
			return !I(this.currentConfig) && !I(this.currentConfig.panel) ? this.currentConfig.panel : "INFORMATION_PANEL";
		},
		isInformationPanel() {
			return this.currentPanel === "INFORMATION_PANEL";
		},
		condition() {
			return I(this.sheet.condition) && (this.sheet.condition = {
				variable: "",
				options: []
			}), this.sheet.condition;
		}
	},
	actions: {
		selectElement(e) {
			this.selectedElement = e;
		},
		selectFirstElement() {
			I(this.canvasElements) || this.selectElement(this.canvasElements[0]);
		},
		loading(e) {
			I(e.modeler) || (this.canvasElements = e.modeler.elements, this.sheet = e.modeler.sheet), this.id = e.id, this.name = e.name, this.activityName = e.activityName, this.selectFirstElement();
		},
		compose() {
			return {
				id: this.id,
				name: this.name,
				activityName: this.activityName,
				modeler: {
					elements: this.canvasElements,
					sheet: this.sheet
				}
			};
		},
		addElement(e) {
			this.canvasElements === void 0 && (this.canvasElements = []), this.canvasElements.push(e), this.selectElement(e);
		},
		removeElement(e) {
			!I(this.canvasElements) && e.id && (at(this.canvasElements, (t) => t.id === e.id), this.selectFirstElement());
		}
	}
}), 
// src/stores/resources.ts
U = t("FormDesignerResources", {
	state: () => ({ resources: {} }),
	getters: { dynamicForm: (e) => e.resources.dynamicForm() },
	actions: { init(e) {
		this.resources = e;
	} }
}), 
// src/components/canvas-toolbar/HFormInformation.vue?vue&type=script&lang.ts
en = e({
	name: "HFormInformation",
	setup() {
		let { id: e, name: t, activityName: n } = H(), r = D(null), i = D(null);
		return {
			id: e,
			name: t,
			activityName: n,
			nameRef: r,
			activityNameRef: i,
			validate: () => {
				let e = r.value, t = i.value;
				return e.validate(), t.validate(), !e.hasError && !t.hasError;
			}
		};
	}
}), 
// \0plugin-vue:export-helper
W = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, G = /*#__PURE__*/ W(en, [["render", 
// src/components/canvas-toolbar/HFormInformation.vue
function(e, t, n, r, i, a) {
	let o = l, s = d;
	return E(), b(s, null, {
		default: P(() => [
			w(o, {
				modelValue: e.id,
				"onUpdate:modelValue": t[0] ||= (t) => e.id = t,
				dense: "",
				outlined: "",
				label: "ID"
			}, null, 8, ["modelValue"]),
			w(o, {
				ref: "nameRef",
				modelValue: e.name,
				"onUpdate:modelValue": t[1] ||= (t) => e.name = t,
				dense: "",
				outlined: "",
				label: "表单名称",
				rules: [(e) => !!e || "表单名称不能为空"]
			}, null, 8, ["modelValue", "rules"]),
			w(o, {
				ref: "activityNameRef",
				modelValue: e.activityName,
				"onUpdate:modelValue": t[2] ||= (t) => e.activityName = t,
				dense: "",
				outlined: "",
				label: "流程节点名称",
				rules: [(e) => !!e || "流程节点不能为空"]
			}, null, 8, ["modelValue", "rules"])
		]),
		_: 1
	});
}]]), K = /*#__PURE__*/ W(e({
	name: "HFormUploadDialog",
	components: { HFormInformation: G },
	props: { modelValue: {
		type: Boolean,
		default: !1
	} },
	emits: [
		"update:modelValue",
		"update:open",
		"save"
	],
	setup(e, { emit: t }) {
		let n = y({
			get: () => e.modelValue,
			set: (e) => {
				t("update:modelValue", e);
			}
		}), r = D(null), i = U(), a = H(), o = () => {
			ot.fire({
				title: "保存成功！",
				text: "您是否需要关闭设计器？",
				icon: "success",
				showCancelButton: !0,
				confirmButtonColor: "#3085d6",
				cancelButtonColor: "#d33",
				confirmButtonText: "确定!",
				cancelButtonText: "取消",
				showClass: { popup: "animate__animated animate__fadeIn" },
				hideClass: { popup: "animate__animated animate__fadeOut" }
			}).then((e) => {
				e.value && (a.isClosed = !0);
			});
		};
		return {
			isOpen: n,
			onSave: () => {
				if (r.value && r.value.validate()) {
					let e = a.compose();
					i.dynamicForm.saveOrUpdate(e).then((e) => {
						n.value = !1, o();
					}).catch((e) => {
						n.value = !1, st.error("保存失败！");
					});
				}
			},
			infoRef: r
		};
	}
}), [["render", 
// src/components/canvas-toolbar/HFormUploadDialog.vue
function(e, t, n, r, a, o) {
	let s = g, c = T, l = R, u = G, d = L, f = F, p = i;
	return E(), b(p, {
		modelValue: e.isOpen,
		"onUpdate:modelValue": t[3] ||= (t) => e.isOpen = t,
		persistent: "",
		"transition-show": "scale",
		"transition-hide": "scale"
	}, {
		default: P(() => [w(f, { style: { width: "20vw" } }, {
			default: P(() => [
				w(l, { class: "row items-center q-pb-none" }, {
					default: P(() => [
						t[4] ||= S("div", { class: "text-h6" }, "上传表单", -1),
						w(s),
						w(c, {
							icon: "close",
							flat: "",
							round: "",
							dense: "",
							onClick: t[0] ||= (t) => e.isOpen = !1
						})
					]),
					_: 1
				}),
				w(l, null, {
					default: P(() => [w(u, { ref: "infoRef" }, null, 512)]),
					_: 1
				}),
				w(d, { align: "right" }, {
					default: P(() => [w(c, {
						label: "取消",
						color: "red",
						onClick: t[1] ||= (t) => e.isOpen = !1
					}), w(c, {
						label: "保存",
						color: "primary",
						onClick: t[2] ||= (t) => e.onSave()
					})]),
					_: 1
				})
			]),
			_: 1
		})]),
		_: 1
	}, 8, ["modelValue"]);
}]]), q = /*#__PURE__*/ W(e({ name: "HCanvasLayout" }), [["render", 
// src/components/library/HCanvasLayout.vue
function(e, t, n, r, i, a) {
	let o = F, s = f, c = p;
	return E(), b(c, null, {
		default: P(() => [w(s, null, {
			default: P(() => [w(o, { class: "q-ma-md" }, {
				default: P(() => [O(e.$slots, "default")]),
				_: 3
			})]),
			_: 3
		})]),
		_: 3
	});
}]]), J = /*#__PURE__*/ W(e({
	name: "HExpansionItem",
	props: { headerClass: {
		type: String,
		default: "text-primary"
	} }
}), [["render", 
// src/components/library/HExpansionItem.vue
function(e, t, n, r, i, a) {
	let s = R, c = F, l = o;
	return E(), b(l, ue({
		"expand-separator": "",
		"header-class": e.headerClass
	}, e.$attrs), {
		default: P(() => [w(c, null, {
			default: P(() => [w(s, null, {
				default: P(() => [O(e.$slots, "default")]),
				_: 3
			})]),
			_: 3
		})]),
		_: 3
	}, 16, ["header-class"]);
}]]), Y = /*#__PURE__*/ W(e({
	name: "HFormPreviewDialog",
	components: { HRendererForm: ut },
	props: { modelValue: {
		type: Boolean,
		default: !1
	} },
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let { canvasElements: n } = H(), r = y({
			get: () => e.modelValue,
			set: (e) => {
				t("update:modelValue", e);
			}
		});
		return {
			isOpen: r,
			state: D({}),
			canvasElements: n,
			onClose: () => {
				r.value = !1;
			}
		};
	}
}), [["render", 
// src/components/canvas-toolbar/HFormPreviewDialog.vue
function(e, t, n, r, a, o) {
	let s = g, c = T, l = R, u = k("h-renderer-form"), d = L, f = F, p = i;
	return E(), b(p, {
		modelValue: e.isOpen,
		"onUpdate:modelValue": t[3] ||= (t) => e.isOpen = t,
		persistent: "",
		"transition-show": "scale",
		"transition-hide": "scale"
	}, {
		default: P(() => [w(f, null, {
			default: P(() => [
				w(l, { class: "row items-center q-pb-none" }, {
					default: P(() => [
						t[4] ||= S("div", { class: "text-h6" }, "预览", -1),
						w(s),
						w(c, {
							icon: "close",
							flat: "",
							round: "",
							dense: "",
							onClick: t[0] ||= (t) => e.onClose()
						})
					]),
					_: 1
				}),
				w(l, null, {
					default: P(() => [w(u, {
						modelValue: e.state,
						"onUpdate:modelValue": t[1] ||= (t) => e.state = t,
						elements: e.canvasElements
					}, null, 8, ["modelValue", "elements"])]),
					_: 1
				}),
				w(d, {
					align: "right",
					class: "bg-white text-red"
				}, {
					default: P(() => [w(c, {
						flat: "",
						label: "确定",
						onClick: t[2] ||= (t) => e.onClose()
					})]),
					_: 1
				})
			]),
			_: 1
		})]),
		_: 1
	}, 8, ["modelValue"]);
}]]), X = /*#__PURE__*/ W(e({
	name: "HCanvasElement",
	components: { HRendererEngine: lt },
	props: {
		element: {
			type: Object,
			required: !0
		},
		selectedId: {
			type: Number,
			required: !0
		}
	},
	setup(e) {
		let t = D(!1), n = H();
		return {
			isHover: t,
			schemas: y(() => [e.element.schema]),
			isSelected: y(() => n.isSelected(e.selectedId)),
			onDelete: () => {
				n.removeElement(e.element);
			}
		};
	}
}), [["render", 
// src/components/canvas/HCanvasElement.vue
function(e, t, n, r, i, a) {
	let o = k("h-renderer-engine"), s = T, c = L, l = F;
	return E(), b(l, {
		class: de([e.isSelected && !e.isHover ? "canvas-item-selected" : "canvas-item"]),
		onMouseover: t[0] ||= (t) => e.isHover = !0,
		onMouseleave: t[1] ||= (t) => e.isHover = !1
	}, {
		default: P(() => [w(o, { schemas: e.schemas }, null, 8, ["schemas"]), e.isHover ? (E(), b(c, {
			key: 0,
			class: "justify-end q-pa-none"
		}, {
			default: P(() => [
				w(s, {
					flat: "",
					round: "",
					size: "sm",
					color: "red",
					icon: "mdi-delete",
					onClick: e.onDelete
				}, null, 8, ["onClick"]),
				w(s, {
					flat: "",
					round: "",
					size: "sm",
					color: "accent",
					icon: "bookmark"
				}),
				w(s, {
					flat: "",
					round: "",
					size: "sm",
					color: "primary",
					icon: "share"
				})
			]),
			_: 1
		})) : ce("", !0)]),
		_: 1
	}, 8, ["class"]);
}], ["__scopeId", "data-v-8129af03"]]), Z = /*#__PURE__*/ W(e({
	name: "HCanvasContainer",
	components: {
		Draggable: V,
		HCanvasElement: X,
		HCanvasLayout: q
	},
	setup(e) {
		let t = H(), { canvasElements: n } = t;
		return {
			isEmptyCanvas: y(() => t.isEmptyCanvas),
			canvasElements: n,
			onSelectedItem: (e) => {
				t.selectElement(e);
			}
		};
	}
}), [["render", 
// src/components/canvas/HCanvasContainer.vue
function(e, t, n, r, i, a) {
	let o = X, s = k("draggable"), c = q;
	return E(), b(c, null, {
		default: P(() => [w(s, {
			"item-key": "id",
			list: e.canvasElements,
			animation: 300,
			group: "widgetGroup",
			class: "canvas-container"
		}, le({
			item: P(({ element: t }) => [(E(), b(o, {
				element: t,
				key: t.config.renderKey,
				"selected-id": t.config.renderKey,
				onClick: (n) => e.onSelectedItem(t)
			}, null, 8, [
				"element",
				"selected-id",
				"onClick"
			]))]),
			_: 2
		}, [e.isEmptyCanvas ? {
			name: "footer",
			fn: P(() => [t[0] ||= S("div", { class: "row text-center canvas-container" }, [S("div", { class: "col-12 self-center text-h6 text-weight-medium text-grey-5" }, "从左侧拖拽或点击来添加字段")], -1)]),
			key: "0"
		} : void 0]), 1032, ["list"])]),
		_: 1
	});
}], ["__scopeId", "data-v-768a54ef"]]), 
// src/lib/constants/index.ts
Q = {
	HideBottomSpace: "hide-bottom-space",
	ItemAligned: "item-aligned"
}, 
// src/components/property-panels/HDatePanel.vue?vue&type=script&setup=true&lang.ts
tn = { class: "q-gutter-y-sm column" }, nn = { class: "q-gutter-y-sm column" }, rn = /*@__PURE__*/ e({
	name: "HDatePanel",
	components: {
		HExpansionItem: J,
		HSwitch: z,
		HTextField: B
	},
	__name: "HDatePanel",
	props: { schema: {} },
	setup(e) {
		let t = e, n = Q, r = y(() => t.schema.attrs), i = y(() => t.schema.models);
		return (e, t) => {
			let a = d;
			return E(), b(a, { bordered: "" }, {
				default: P(() => [
					w(M(J), {
						icon: "mdi-information",
						label: "常规",
						"default-opened": ""
					}, {
						default: P(() => [w(M(B), {
							modelValue: i.value.modelValue.name,
							"onUpdate:modelValue": t[0] ||= (e) => i.value.modelValue.name = e,
							dense: "",
							label: "名称"
						}, null, 8, ["modelValue"]), w(M(B), {
							modelValue: r.value.label,
							"onUpdate:modelValue": t[1] ||= (e) => r.value.label = e,
							dense: "",
							label: "Label"
						}, null, 8, ["modelValue"])]),
						_: 1
					}),
					w(M(J), {
						icon: "mdi-eject-circle",
						label: "状态"
					}, {
						default: P(() => [S("div", tn, [w(M(z), {
							modelValue: r.value.disable,
							"onUpdate:modelValue": t[2] ||= (e) => r.value.disable = e,
							label: "Disable"
						}, null, 8, ["modelValue"]), w(M(z), {
							modelValue: r.value.readonly,
							"onUpdate:modelValue": t[3] ||= (e) => r.value.readonly = e,
							label: "Readonly"
						}, null, 8, ["modelValue"])])]),
						_: 1
					}),
					w(M(J), {
						icon: "mdi-image-edit",
						label: "外观"
					}, {
						default: P(() => [S("div", nn, [
							w(M(z), {
								modelValue: r.value.dark,
								"onUpdate:modelValue": t[4] ||= (e) => r.value.dark = e,
								label: "Dark"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.filled,
								"onUpdate:modelValue": t[5] ||= (e) => r.value.filled = e,
								label: "Filled"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.outlined,
								"onUpdate:modelValue": t[6] ||= (e) => r.value.outlined = e,
								label: "Outlined"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.borderless,
								"onUpdate:modelValue": t[7] ||= (e) => r.value.borderless = e,
								label: "Borderless"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.standout,
								"onUpdate:modelValue": t[8] ||= (e) => r.value.standout = e,
								label: "Standout"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value[M(n).HideBottomSpace],
								"onUpdate:modelValue": t[9] ||= (e) => r.value[M(n).HideBottomSpace] = e,
								label: "Hide Bottom Space"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.rounded,
								"onUpdate:modelValue": t[10] ||= (e) => r.value.rounded = e,
								label: "Rounded"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.square,
								"onUpdate:modelValue": t[11] ||= (e) => r.value.square = e,
								label: "Square"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.dense,
								"onUpdate:modelValue": t[12] ||= (e) => r.value.dense = e,
								label: "Dense"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value[M(n).ItemAligned],
								"onUpdate:modelValue": t[13] ||= (e) => r.value[M(n).ItemAligned] = e,
								label: "Item Aligned"
							}, null, 8, ["modelValue"])
						])]),
						_: 1
					})
				]),
				_: 1
			});
		};
	}
}), 
// src/components/property-panels/HPasswordPanel.vue?vue&type=script&setup=true&lang.ts
an = { class: "q-gutter-y-sm column" }, on = { class: "q-gutter-y-sm column" }, sn = /*@__PURE__*/ e({
	name: "HPasswordPanel",
	components: {
		HExpansionItem: J,
		HSwitch: z,
		HTextField: B
	},
	__name: "HPasswordPanel",
	props: { schema: {} },
	setup(e) {
		let t = e, n = Q, r = y(() => t.schema.attrs), i = y(() => t.schema.models);
		return (e, t) => {
			let a = d;
			return E(), b(a, { bordered: "" }, {
				default: P(() => [
					w(M(J), {
						icon: "mdi-information",
						label: "常规",
						"default-opened": ""
					}, {
						default: P(() => [w(M(B), {
							modelValue: i.value.modelValue.name,
							"onUpdate:modelValue": t[0] ||= (e) => i.value.modelValue.name = e,
							dense: "",
							label: "名称"
						}, null, 8, ["modelValue"]), w(M(B), {
							modelValue: r.value.label,
							"onUpdate:modelValue": t[1] ||= (e) => r.value.label = e,
							dense: "",
							label: "Label"
						}, null, 8, ["modelValue"])]),
						_: 1
					}),
					w(M(J), {
						icon: "mdi-eject-circle",
						label: "状态"
					}, {
						default: P(() => [S("div", an, [w(M(z), {
							modelValue: r.value.disable,
							"onUpdate:modelValue": t[2] ||= (e) => r.value.disable = e,
							label: "Disable"
						}, null, 8, ["modelValue"]), w(M(z), {
							modelValue: r.value.readonly,
							"onUpdate:modelValue": t[3] ||= (e) => r.value.readonly = e,
							label: "Readonly"
						}, null, 8, ["modelValue"])])]),
						_: 1
					}),
					w(M(J), {
						icon: "mdi-image-edit",
						label: "外观"
					}, {
						default: P(() => [S("div", on, [
							w(M(z), {
								modelValue: r.value.dark,
								"onUpdate:modelValue": t[4] ||= (e) => r.value.dark = e,
								label: "Dark"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.filled,
								"onUpdate:modelValue": t[5] ||= (e) => r.value.filled = e,
								label: "Filled"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.outlined,
								"onUpdate:modelValue": t[6] ||= (e) => r.value.outlined = e,
								label: "Outlined"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.borderless,
								"onUpdate:modelValue": t[7] ||= (e) => r.value.borderless = e,
								label: "Borderless"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.standout,
								"onUpdate:modelValue": t[8] ||= (e) => r.value.standout = e,
								label: "Standout"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value[M(n).HideBottomSpace],
								"onUpdate:modelValue": t[9] ||= (e) => r.value[M(n).HideBottomSpace] = e,
								label: "Hide Bottom Space"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.rounded,
								"onUpdate:modelValue": t[10] ||= (e) => r.value.rounded = e,
								label: "Rounded"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.square,
								"onUpdate:modelValue": t[11] ||= (e) => r.value.square = e,
								label: "Square"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.dense,
								"onUpdate:modelValue": t[12] ||= (e) => r.value.dense = e,
								label: "Dense"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value[M(n).ItemAligned],
								"onUpdate:modelValue": t[13] ||= (e) => r.value[M(n).ItemAligned] = e,
								label: "Item Aligned"
							}, null, 8, ["modelValue"])
						])]),
						_: 1
					})
				]),
				_: 1
			});
		};
	}
}), cn = /*#__PURE__*/ W(e({
	name: "HConditionVariable",
	components: {
		HExpansionItem: J,
		HTextField: B
	},
	setup(e) {
		let { condition: t } = H(), n = [{
			align: "center",
			name: "label",
			field: "calories",
			label: "标签"
		}, {
			align: "center",
			name: "value",
			field: "fat",
			label: "值"
		}], r = D([{
			label: "option1",
			value: !0
		}, {
			label: "option2",
			value: !1
		}]);
		return {
			tableColumns: n,
			tableRows: r,
			condition: t,
			onModify: () => {
				t.options = r.value;
			}
		};
	}
}), [["render", 
// src/components/property-elements/HConditionVariable.vue
function(e, t, n, r, i, a) {
	let o = k("h-text-field"), s = l, c = m, u = re, d = oe, f = te, p = J;
	return E(), b(p, {
		icon: "mdi-variable",
		label: "流程变量"
	}, {
		default: P(() => [w(o, {
			modelValue: e.condition.variable,
			"onUpdate:modelValue": t[0] ||= (t) => e.condition.variable = t,
			dense: "",
			label: "变量名称"
		}, null, 8, ["modelValue"]), w(f, {
			rows: e.tableRows,
			columns: e.tableColumns,
			"row-key": "name",
			dense: "",
			flat: "",
			bordered: "",
			"hide-pagination": "",
			"card-container-class": "q-ml-2"
		}, {
			body: P((t) => [w(d, { props: t }, {
				default: P(() => [w(u, {
					key: "label",
					props: t
				}, {
					default: P(() => [C(j(t.row.label) + " ", 1), w(c, {
						modelValue: t.row.label,
						"onUpdate:modelValue": [(e) => t.row.label = e, e.onModify],
						title: "修改标签",
						buttons: "",
						"label-set": "确定",
						"label-cancel": "取消"
					}, {
						default: P((e) => [w(s, {
							modelValue: e.value,
							"onUpdate:modelValue": (t) => e.value = t,
							dense: "",
							autofocus: ""
						}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
						_: 1
					}, 8, ["modelValue", "onUpdate:modelValue"])]),
					_: 2
				}, 1032, ["props"]), w(u, {
					key: "value",
					props: t
				}, {
					default: P(() => [C(j(t.row.value), 1)]),
					_: 2
				}, 1032, ["props"])]),
				_: 2
			}, 1032, ["props"])]),
			_: 1
		}, 8, ["rows", "columns"])]),
		_: 1
	});
}]]), ln = /*#__PURE__*/ W(e({
	name: "HSheetPanel",
	components: { HConditionVariable: cn }
}), [["render", 
// src/components/property-panels/HSheetPanel.vue
function(e, t, n, r, i, a) {
	let o = cn, s = d;
	return E(), b(s, { bordered: "" }, {
		default: P(() => [w(o)]),
		_: 1
	});
}]]), 
// src/components/property-panels/HTextareaPanel.vue?vue&type=script&setup=true&lang.ts
un = { class: "q-gutter-y-sm column" }, dn = { class: "q-gutter-y-sm column" }, er = /*@__PURE__*/ e({
	name: "HTextareaPanel",
	components: {
		HExpansionItem: J,
		HSwitch: z,
		HTextField: B
	},
	__name: "HTextareaPanel",
	props: { schema: {} },
	setup(e) {
		let t = e, n = Q, r = y(() => t.schema.attrs), i = y(() => t.schema.models);
		return (e, t) => {
			let a = d;
			return E(), b(a, { bordered: "" }, {
				default: P(() => [
					w(M(J), {
						icon: "mdi-information",
						label: "常规",
						"default-opened": ""
					}, {
						default: P(() => [w(M(B), {
							modelValue: i.value.modelValue.name,
							"onUpdate:modelValue": t[0] ||= (e) => i.value.modelValue.name = e,
							dense: "",
							label: "名称"
						}, null, 8, ["modelValue"]), w(M(B), {
							modelValue: r.value.label,
							"onUpdate:modelValue": t[1] ||= (e) => r.value.label = e,
							dense: "",
							label: "Label"
						}, null, 8, ["modelValue"])]),
						_: 1
					}),
					w(M(J), {
						icon: "mdi-eject-circle",
						label: "状态"
					}, {
						default: P(() => [S("div", un, [w(M(z), {
							modelValue: r.value.disable,
							"onUpdate:modelValue": t[2] ||= (e) => r.value.disable = e,
							label: "Disable"
						}, null, 8, ["modelValue"]), w(M(z), {
							modelValue: r.value.readonly,
							"onUpdate:modelValue": t[3] ||= (e) => r.value.readonly = e,
							label: "Readonly"
						}, null, 8, ["modelValue"])])]),
						_: 1
					}),
					w(M(J), {
						icon: "mdi-image-edit",
						label: "外观"
					}, {
						default: P(() => [S("div", dn, [
							w(M(z), {
								modelValue: r.value.dark,
								"onUpdate:modelValue": t[4] ||= (e) => r.value.dark = e,
								label: "Dark"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.filled,
								"onUpdate:modelValue": t[5] ||= (e) => r.value.filled = e,
								label: "Filled"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.outlined,
								"onUpdate:modelValue": t[6] ||= (e) => r.value.outlined = e,
								label: "Outlined"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.borderless,
								"onUpdate:modelValue": t[7] ||= (e) => r.value.borderless = e,
								label: "Borderless"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.standout,
								"onUpdate:modelValue": t[8] ||= (e) => r.value.standout = e,
								label: "Standout"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value[M(n).HideBottomSpace],
								"onUpdate:modelValue": t[9] ||= (e) => r.value[M(n).HideBottomSpace] = e,
								label: "Hide Bottom Space"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.rounded,
								"onUpdate:modelValue": t[10] ||= (e) => r.value.rounded = e,
								label: "Rounded"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.square,
								"onUpdate:modelValue": t[11] ||= (e) => r.value.square = e,
								label: "Square"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.dense,
								"onUpdate:modelValue": t[12] ||= (e) => r.value.dense = e,
								label: "Dense"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value[M(n).ItemAligned],
								"onUpdate:modelValue": t[13] ||= (e) => r.value[M(n).ItemAligned] = e,
								label: "Item Aligned"
							}, null, 8, ["modelValue"])
						])]),
						_: 1
					})
				]),
				_: 1
			});
		};
	}
}), 
// src/components/property-panels/HTextFieldPanel.vue?vue&type=script&setup=true&lang.ts
tr = { class: "q-gutter-y-sm column" }, nr = { class: "q-gutter-y-sm column" }, rr = /*@__PURE__*/ e({
	name: "HTextFieldPanel",
	components: {
		HExpansionItem: J,
		HSwitch: z,
		HTextField: B
	},
	__name: "HTextFieldPanel",
	props: { schema: {} },
	setup(e) {
		let t = e, n = Q, r = y(() => t.schema.attrs), i = y(() => t.schema.models);
		return (e, t) => {
			let a = d;
			return E(), b(a, { bordered: "" }, {
				default: P(() => [
					w(M(J), {
						icon: "mdi-information",
						label: "常规",
						"default-opened": ""
					}, {
						default: P(() => [w(M(B), {
							modelValue: i.value.modelValue.name,
							"onUpdate:modelValue": t[0] ||= (e) => i.value.modelValue.name = e,
							dense: "",
							label: "名称"
						}, null, 8, ["modelValue"]), w(M(B), {
							modelValue: r.value.label,
							"onUpdate:modelValue": t[1] ||= (e) => r.value.label = e,
							dense: "",
							label: "Label"
						}, null, 8, ["modelValue"])]),
						_: 1
					}),
					w(M(J), {
						icon: "mdi-eject-circle",
						label: "状态"
					}, {
						default: P(() => [S("div", tr, [w(M(z), {
							modelValue: r.value.disable,
							"onUpdate:modelValue": t[2] ||= (e) => r.value.disable = e,
							label: "Disable"
						}, null, 8, ["modelValue"]), w(M(z), {
							modelValue: r.value.readonly,
							"onUpdate:modelValue": t[3] ||= (e) => r.value.readonly = e,
							label: "Readonly"
						}, null, 8, ["modelValue"])])]),
						_: 1
					}),
					w(M(J), {
						icon: "mdi-image-edit",
						label: "外观"
					}, {
						default: P(() => [S("div", nr, [
							w(M(z), {
								modelValue: r.value.dark,
								"onUpdate:modelValue": t[4] ||= (e) => r.value.dark = e,
								label: "Dark"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.filled,
								"onUpdate:modelValue": t[5] ||= (e) => r.value.filled = e,
								label: "Filled"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.outlined,
								"onUpdate:modelValue": t[6] ||= (e) => r.value.outlined = e,
								label: "Outlined"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.borderless,
								"onUpdate:modelValue": t[7] ||= (e) => r.value.borderless = e,
								label: "Borderless"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.standout,
								"onUpdate:modelValue": t[8] ||= (e) => r.value.standout = e,
								label: "Standout"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value[M(n).HideBottomSpace],
								"onUpdate:modelValue": t[9] ||= (e) => r.value[M(n).HideBottomSpace] = e,
								label: "Hide Bottom Space"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.rounded,
								"onUpdate:modelValue": t[10] ||= (e) => r.value.rounded = e,
								label: "Rounded"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.square,
								"onUpdate:modelValue": t[11] ||= (e) => r.value.square = e,
								label: "Square"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value.dense,
								"onUpdate:modelValue": t[12] ||= (e) => r.value.dense = e,
								label: "Dense"
							}, null, 8, ["modelValue"]),
							w(M(z), {
								modelValue: r.value[M(n).ItemAligned],
								"onUpdate:modelValue": t[13] ||= (e) => r.value[M(n).ItemAligned] = e,
								label: "Item Aligned"
							}, null, 8, ["modelValue"])
						])]),
						_: 1
					})
				]),
				_: 1
			});
		};
	}
}), 
// src/components/property-panels/HTimePanel.vue?vue&type=script&setup=true&lang.ts
ir = { class: "q-gutter-y-sm column" }, ar = { class: "q-gutter-y-sm column" }, 
// src/components/canvas-panel/HPropertyPanel.vue
or = /*@__PURE__*/ e({
	name: "HGeneratorLayout",
	components: {
		HSheetPanel: ln,
		HFormInformation: G,
		DATE_PICKER: rn,
		PASSWORD: sn,
		TEXT_AREA: er,
		TEXT_FIELD: rr,
		TIME_PICKER: /*@__PURE__*/ e({
			name: "HTimePanel",
			components: {
				HExpansionItem: J,
				HSwitch: z,
				HTextField: B
			},
			__name: "HTimePanel",
			props: { schema: {} },
			setup(e) {
				let t = e, n = Q, r = y(() => t.schema.attrs), i = y(() => t.schema.models);
				return (e, t) => {
					let a = d;
					return E(), b(a, { bordered: "" }, {
						default: P(() => [
							w(M(J), {
								icon: "mdi-information",
								label: "常规",
								"default-opened": ""
							}, {
								default: P(() => [w(M(B), {
									modelValue: i.value.modelValue.name,
									"onUpdate:modelValue": t[0] ||= (e) => i.value.modelValue.name = e,
									dense: "",
									label: "名称"
								}, null, 8, ["modelValue"]), w(M(B), {
									modelValue: r.value.label,
									"onUpdate:modelValue": t[1] ||= (e) => r.value.label = e,
									dense: "",
									label: "Label"
								}, null, 8, ["modelValue"])]),
								_: 1
							}),
							w(M(J), {
								icon: "mdi-eject-circle",
								label: "状态"
							}, {
								default: P(() => [S("div", ir, [w(M(z), {
									modelValue: r.value.disable,
									"onUpdate:modelValue": t[2] ||= (e) => r.value.disable = e,
									label: "Disable"
								}, null, 8, ["modelValue"]), w(M(z), {
									modelValue: r.value.readonly,
									"onUpdate:modelValue": t[3] ||= (e) => r.value.readonly = e,
									label: "Readonly"
								}, null, 8, ["modelValue"])])]),
								_: 1
							}),
							w(M(J), {
								icon: "mdi-image-edit",
								label: "外观"
							}, {
								default: P(() => [S("div", ar, [
									w(M(z), {
										modelValue: r.value.dark,
										"onUpdate:modelValue": t[4] ||= (e) => r.value.dark = e,
										label: "Dark"
									}, null, 8, ["modelValue"]),
									w(M(z), {
										modelValue: r.value.filled,
										"onUpdate:modelValue": t[5] ||= (e) => r.value.filled = e,
										label: "Filled"
									}, null, 8, ["modelValue"]),
									w(M(z), {
										modelValue: r.value.outlined,
										"onUpdate:modelValue": t[6] ||= (e) => r.value.outlined = e,
										label: "Outlined"
									}, null, 8, ["modelValue"]),
									w(M(z), {
										modelValue: r.value.borderless,
										"onUpdate:modelValue": t[7] ||= (e) => r.value.borderless = e,
										label: "Borderless"
									}, null, 8, ["modelValue"]),
									w(M(z), {
										modelValue: r.value.standout,
										"onUpdate:modelValue": t[8] ||= (e) => r.value.standout = e,
										label: "Standout"
									}, null, 8, ["modelValue"]),
									w(M(z), {
										modelValue: r.value[M(n).HideBottomSpace],
										"onUpdate:modelValue": t[9] ||= (e) => r.value[M(n).HideBottomSpace] = e,
										label: "Hide Bottom Space"
									}, null, 8, ["modelValue"]),
									w(M(z), {
										modelValue: r.value.rounded,
										"onUpdate:modelValue": t[10] ||= (e) => r.value.rounded = e,
										label: "Rounded"
									}, null, 8, ["modelValue"]),
									w(M(z), {
										modelValue: r.value.square,
										"onUpdate:modelValue": t[11] ||= (e) => r.value.square = e,
										label: "Square"
									}, null, 8, ["modelValue"]),
									w(M(z), {
										modelValue: r.value.dense,
										"onUpdate:modelValue": t[12] ||= (e) => r.value.dense = e,
										label: "Dense"
									}, null, 8, ["modelValue"]),
									w(M(z), {
										modelValue: r.value[M(n).ItemAligned],
										"onUpdate:modelValue": t[13] ||= (e) => r.value[M(n).ItemAligned] = e,
										label: "Item Aligned"
									}, null, 8, ["modelValue"])
								])]),
								_: 1
							})
						]),
						_: 1
					});
				};
			}
		})
	},
	__name: "HPropertyPanel",
	setup(e) {
		let t = H(), { isInformationPanel: n, currentSchema: r, currentPanel: i } = it(t), a = A("info"), o = A("display");
		return (e, t) => {
			let s = _, c = ne, l = h, u = v, d = ee, f = F;
			return M(n) ? (E(), b(f, { key: 0 }, {
				default: P(() => [
					w(c, {
						modelValue: a.value,
						"onUpdate:modelValue": t[0] ||= (e) => a.value = e,
						dense: "",
						class: "text-grey",
						"active-color": "primary",
						"indicator-color": "primary",
						align: "justify",
						"narrow-indicator": ""
					}, {
						default: P(() => [w(s, {
							name: "info",
							label: "信息"
						})]),
						_: 1
					}, 8, ["modelValue"]),
					w(l),
					w(d, {
						modelValue: a.value,
						"onUpdate:modelValue": t[1] ||= (e) => a.value = e,
						animated: ""
					}, {
						default: P(() => [w(u, { name: "info" }, {
							default: P(() => [w(M(G))]),
							_: 1
						})]),
						_: 1
					}, 8, ["modelValue"])
				]),
				_: 1
			})) : (E(), b(f, { key: 1 }, {
				default: P(() => [
					w(c, {
						modelValue: o.value,
						"onUpdate:modelValue": t[2] ||= (e) => o.value = e,
						dense: "",
						class: "text-grey",
						"active-color": "primary",
						"indicator-color": "primary",
						align: "justify",
						"narrow-indicator": ""
					}, {
						default: P(() => [w(s, {
							name: "display",
							label: "显示"
						}), w(s, {
							name: "sheet",
							label: "表单"
						})]),
						_: 1
					}, 8, ["modelValue"]),
					w(l),
					w(d, {
						modelValue: o.value,
						"onUpdate:modelValue": t[3] ||= (e) => o.value = e,
						animated: ""
					}, {
						default: P(() => [w(u, {
							name: "display",
							class: "q-pa-none"
						}, {
							default: P(() => [(E(), b(rt(M(i)), { schema: M(r) }, null, 8, ["schema"]))]),
							_: 1
						}), w(u, {
							name: "sheet",
							class: "q-pa-none"
						}, {
							default: P(() => [w(M(ln))]),
							_: 1
						})]),
						_: 1
					}, 8, ["modelValue"])
				]),
				_: 1
			}));
		};
	}
}), 
// src/components/canvas-panel/HWidgetPanel.vue?vue&type=script&lang.ts
sr = e({
	name: "HWidgetPanel",
	components: { Draggable: V },
	setup() {
		let e = dt, t = H(), n = (e) => ct.create(e);
		return {
			widgetGroups: e,
			cloneWidget: n,
			addWidget: (e) => {
				let r = n(e);
				t.addElement(r);
			}
		};
	}
}), 
// src/components/canvas-panel/HWidgetPanel.vue
cr = { class: "widget-list" }, lr = { class: "widget-title" }, ur = ["onClick"], dr = { class: "widget-body" }, ei = /*#__PURE__*/ W(sr, [["render", function(e, t, n, r, i, a) {
	let o = c, s = k("draggable");
	return E(), x("div", cr, [(E(!0), x(se, null, nt(e.widgetGroups, (t, n) => (E(), x("div", { key: n }, [S("div", lr, j(t.title), 1), w(s, {
		modelValue: t.list,
		"onUpdate:modelValue": (e) => t.list = e,
		"item-key": "schemaName",
		draggable: ".widget-item",
		sort: !1,
		group: {
			name: "widgetGroup",
			pull: "clone",
			put: !1
		},
		clone: e.cloneWidget
	}, {
		item: P(({ element: t }) => [S("div", {
			class: "widget-item",
			onClick: (n) => e.addWidget(t)
		}, [S("div", dr, [w(o, { name: t.icon }, null, 8, ["name"]), C(" " + j(t.title), 1)])], 8, ur)]),
		_: 1
	}, 8, [
		"modelValue",
		"onUpdate:modelValue",
		"clone"
	])]))), 128))]);
}], ["__scopeId", "data-v-ae3d4bd2"]]), $ = /*#__PURE__*/ W(e({
	name: "HDynamicForms",
	components: {
		HWidgetPanel: ei,
		HPropertyPanel: or,
		HCanvasContainer: Z,
		HFormPreviewDialog: Y,
		HFormUploadDialog: K
	},
	props: {
		instance: {
			type: Object,
			required: !0
		},
		title: {
			type: String,
			default: "Dante Cloud Form Designer"
		},
		container: {
			type: Boolean,
			default: !1
		},
		height: {
			type: String,
			default: "90vh"
		},
		item: {
			type: Object,
			default: () => ({})
		}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = D(!1), r = D(!1), i = D(!1), a = D(!1), o = U(), s = H();
		return N(() => e.item, (t) => {
			o.init(e.instance), s.loading(t);
		}, {
			deep: !0,
			immediate: !0
		}), N(() => s.isClosed, (e) => {
			e && t("close");
		}), tt(() => {
			o.$reset(), s.$reset();
		}), {
			leftDrawerOpen: n,
			toggleLeftDrawer() {
				n.value = !n.value;
			},
			rightDrawerOpen: r,
			toggleRightDrawer() {
				r.value = !r.value;
			},
			openPreview: i,
			openUpload: a
		};
	}
}), [["render", 
// src/components/HDynamicForms.vue
function(e, t, n, r, i, o) {
	let c = T, l = ae, d = ie, f = s, p = ei, m = a, h = or, g = Z, _ = Y, v = K, ee = u;
	return E(), b(ee, {
		view: "lHr LpR lfr",
		container: e.container,
		class: "bg-grey-2",
		style: et(`height: ${e.height}`)
	}, {
		default: P(() => [
			w(f, {
				bordered: "",
				class: "text-primary bg-white"
			}, {
				default: P(() => [w(d, null, {
					default: P(() => [
						w(c, {
							dense: "",
							flat: "",
							round: "",
							icon: "menu",
							onClick: t[0] ||= (t) => e.leftDrawerOpen = !e.leftDrawerOpen
						}),
						w(l, null, {
							default: P(() => [C(j(e.title), 1)]),
							_: 1
						}),
						w(c, {
							flat: "",
							round: "",
							dense: "",
							icon: "mdi-eye",
							class: "q-mr-xs",
							onClick: t[1] ||= (t) => e.openPreview = !0
						}),
						w(c, {
							flat: "",
							round: "",
							dense: "",
							icon: "mdi-cloud-upload",
							onClick: t[2] ||= (t) => e.openUpload = !0
						})
					]),
					_: 1
				})]),
				_: 1
			}),
			w(m, {
				"show-if-above": "",
				modelValue: e.leftDrawerOpen,
				"onUpdate:modelValue": t[3] ||= (t) => e.leftDrawerOpen = t,
				side: "left",
				behavior: "desktop",
				bordered: ""
			}, {
				default: P(() => [w(p)]),
				_: 1
			}, 8, ["modelValue"]),
			w(m, {
				"show-if-above": "",
				modelValue: e.rightDrawerOpen,
				"onUpdate:modelValue": t[4] ||= (t) => e.rightDrawerOpen = t,
				side: "right",
				behavior: "desktop",
				bordered: ""
			}, {
				default: P(() => [w(h)]),
				_: 1
			}, 8, ["modelValue"]),
			w(g),
			w(_, {
				modelValue: e.openPreview,
				"onUpdate:modelValue": t[5] ||= (t) => e.openPreview = t
			}, null, 8, ["modelValue"]),
			w(v, {
				modelValue: e.openUpload,
				"onUpdate:modelValue": t[6] ||= (t) => e.openUpload = t
			}, null, 8, ["modelValue"])
		]),
		_: 1
	}, 8, ["container", "style"]);
}]]);
// src/components/index.ts
$.install = (e) => {
	e.component($.name, $);
};
// src/index.ts
var ti = [$], ni = { install: (e) => {
	ti.map((t) => e.component(t.name, t));
} };
export { Q as Attributes, ct as ElementUtils, $ as HDynamicForms, n as Swal, dt as WIDGET_DEFINITIONS, ni as default, r as toast };
