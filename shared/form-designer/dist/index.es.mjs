import { QBtn as e, QCard as t, QCardActions as n, QCardSection as r, QDialog as i, QDrawer as a, QExpansionItem as o, QHeader as s, QIcon as c, QInput as l, QLayout as u, QList as d, QPage as f, QPageContainer as p, QPopupEdit as m, QSeparator as h, QSpace as g, QTab as _, QTabPanel as v, QTabPanels as y, QTable as ee, QTabs as te, QTd as ne, QToolbar as re, QToolbarTitle as ie, QTr as ae } from "quasar";
import { Fragment as oe, computed as b, createBlock as x, createCommentVNode as se, createElementBlock as S, createElementVNode as C, createSlots as ce, createTextVNode as w, createVNode as T, defineComponent as E, mergeProps as le, normalizeClass as ue, normalizeStyle as de, onUnmounted as et, openBlock as D, ref as O, renderList as tt, renderSlot as k, resolveComponent as A, resolveDynamicComponent as nt, shallowRef as j, toDisplayString as M, unref as N, watch as P, withCtx as F } from "vue";
import { defineStore as I, storeToRefs as rt } from "pinia";
import { isEmpty as L, remove as it } from "lodash-es";
import { Swal as at, Swal as ot, toast as st, toast as ct } from "@herodotus/core";
import { ElementUtils as R, HRendererEngine as lt, HRendererForm as ut, WIDGET_DEFINITIONS as z } from "@herodotus-cloud/form-engine";
import { HSwitch as B, HTextField as V } from "@herodotus-cloud/components";
import H from "vuedraggable";
// src/stores/canvas.ts
var U = I("FormDesignerCanvas", {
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
			return (t) => !L(e.selectedElement) && e.selectedElement.id ? e.selectedElement.config.renderKey === t : !1;
		},
		isEmptyCanvas: (e) => L(e.canvasElements),
		getElements: (e) => e.canvasElements,
		currentSchema() {
			return !L(this.selectedElement) && !L(this.selectedElement.schema) ? this.selectedElement.schema : {};
		},
		currentConfig() {
			return !L(this.selectedElement) && !L(this.selectedElement.config) ? this.selectedElement.config : {};
		},
		currentPanel() {
			return !L(this.currentConfig) && !L(this.currentConfig.panel) ? this.currentConfig.panel : "INFORMATION_PANEL";
		},
		isInformationPanel() {
			return this.currentPanel === "INFORMATION_PANEL";
		},
		condition() {
			return L(this.sheet.condition) && (this.sheet.condition = {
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
			L(this.canvasElements) || this.selectElement(this.canvasElements[0]);
		},
		loading(e) {
			L(e.modeler) || (this.canvasElements = e.modeler.elements, this.sheet = e.modeler.sheet), this.id = e.id, this.name = e.name, this.activityName = e.activityName, this.selectFirstElement();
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
			!L(this.canvasElements) && e.id && (it(this.canvasElements, (t) => t.id === e.id), this.selectFirstElement());
		}
	}
}), W = I("FormDesignerResources", {
	state: () => ({ resources: {} }),
	getters: { dynamicForm: (e) => e.resources.dynamicForm() },
	actions: { init(e) {
		this.resources = e;
	} }
}), dt = E({
	name: "HFormInformation",
	setup() {
		let { id: e, name: t, activityName: n } = U(), r = O(null), i = O(null);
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
}), G = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, K = /*#__PURE__*/ G(dt, [["render", function(e, t, n, r, i, a) {
	let o = l, s = d;
	return D(), x(s, null, {
		default: F(() => [
			T(o, {
				modelValue: e.id,
				"onUpdate:modelValue": t[0] ||= (t) => e.id = t,
				dense: "",
				outlined: "",
				label: "ID"
			}, null, 8, ["modelValue"]),
			T(o, {
				ref: "nameRef",
				modelValue: e.name,
				"onUpdate:modelValue": t[1] ||= (t) => e.name = t,
				dense: "",
				outlined: "",
				label: "表单名称",
				rules: [(e) => !!e || "表单名称不能为空"]
			}, null, 8, ["modelValue", "rules"]),
			T(o, {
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
}]]), q = /*#__PURE__*/ G(E({
	name: "HFormUploadDialog",
	components: { HFormInformation: K },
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
		let n = b({
			get: () => e.modelValue,
			set: (e) => {
				t("update:modelValue", e);
			}
		}), r = O(null), i = W(), a = U(), o = () => {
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
						n.value = !1, ct.error("保存失败！");
					});
				}
			},
			infoRef: r
		};
	}
}), [["render", function(a, o, s, c, l, u) {
	let d = g, f = e, p = r, m = K, h = n, _ = t, v = i;
	return D(), x(v, {
		modelValue: a.isOpen,
		"onUpdate:modelValue": o[3] ||= (e) => a.isOpen = e,
		persistent: "",
		"transition-show": "scale",
		"transition-hide": "scale"
	}, {
		default: F(() => [T(_, { style: { width: "20vw" } }, {
			default: F(() => [
				T(p, { class: "row items-center q-pb-none" }, {
					default: F(() => [
						o[4] ||= C("div", { class: "text-h6" }, "上传表单", -1),
						T(d),
						T(f, {
							icon: "close",
							flat: "",
							round: "",
							dense: "",
							onClick: o[0] ||= (e) => a.isOpen = !1
						})
					]),
					_: 1
				}),
				T(p, null, {
					default: F(() => [T(m, { ref: "infoRef" }, null, 512)]),
					_: 1
				}),
				T(h, { align: "right" }, {
					default: F(() => [T(f, {
						label: "取消",
						color: "red",
						onClick: o[1] ||= (e) => a.isOpen = !1
					}), T(f, {
						label: "保存",
						color: "primary",
						onClick: o[2] ||= (e) => a.onSave()
					})]),
					_: 1
				})
			]),
			_: 1
		})]),
		_: 1
	}, 8, ["modelValue"]);
}]]), J = /*#__PURE__*/ G(E({ name: "HCanvasLayout" }), [["render", function(e, n, r, i, a, o) {
	let s = t, c = f, l = p;
	return D(), x(l, null, {
		default: F(() => [T(c, null, {
			default: F(() => [T(s, { class: "q-ma-md" }, {
				default: F(() => [k(e.$slots, "default")]),
				_: 3
			})]),
			_: 3
		})]),
		_: 3
	});
}]]), Y = /*#__PURE__*/ G(E({
	name: "HExpansionItem",
	props: { headerClass: {
		type: String,
		default: "text-primary"
	} }
}), [["render", function(e, n, i, a, s, c) {
	let l = r, u = t, d = o;
	return D(), x(d, le({
		"expand-separator": "",
		"header-class": e.headerClass
	}, e.$attrs), {
		default: F(() => [T(u, null, {
			default: F(() => [T(l, null, {
				default: F(() => [k(e.$slots, "default")]),
				_: 3
			})]),
			_: 3
		})]),
		_: 3
	}, 16, ["header-class"]);
}]]), X = /*#__PURE__*/ G(E({
	name: "HFormPreviewDialog",
	components: { HRendererForm: ut },
	props: { modelValue: {
		type: Boolean,
		default: !1
	} },
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let { canvasElements: n } = U(), r = b({
			get: () => e.modelValue,
			set: (e) => {
				t("update:modelValue", e);
			}
		});
		return {
			isOpen: r,
			state: O({}),
			canvasElements: n,
			onClose: () => {
				r.value = !1;
			}
		};
	}
}), [["render", function(a, o, s, c, l, u) {
	let d = g, f = e, p = r, m = A("h-renderer-form"), h = n, _ = t, v = i;
	return D(), x(v, {
		modelValue: a.isOpen,
		"onUpdate:modelValue": o[3] ||= (e) => a.isOpen = e,
		persistent: "",
		"transition-show": "scale",
		"transition-hide": "scale"
	}, {
		default: F(() => [T(_, null, {
			default: F(() => [
				T(p, { class: "row items-center q-pb-none" }, {
					default: F(() => [
						o[4] ||= C("div", { class: "text-h6" }, "预览", -1),
						T(d),
						T(f, {
							icon: "close",
							flat: "",
							round: "",
							dense: "",
							onClick: o[0] ||= (e) => a.onClose()
						})
					]),
					_: 1
				}),
				T(p, null, {
					default: F(() => [T(m, {
						modelValue: a.state,
						"onUpdate:modelValue": o[1] ||= (e) => a.state = e,
						elements: a.canvasElements
					}, null, 8, ["modelValue", "elements"])]),
					_: 1
				}),
				T(h, {
					align: "right",
					class: "bg-white text-red"
				}, {
					default: F(() => [T(f, {
						flat: "",
						label: "确定",
						onClick: o[2] ||= (e) => a.onClose()
					})]),
					_: 1
				})
			]),
			_: 1
		})]),
		_: 1
	}, 8, ["modelValue"]);
}]]), Z = /*#__PURE__*/ G(E({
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
		let t = O(!1), n = U();
		return {
			isHover: t,
			schemas: b(() => [e.element.schema]),
			isSelected: b(() => n.isSelected(e.selectedId)),
			onDelete: () => {
				n.removeElement(e.element);
			}
		};
	}
}), [["render", function(r, i, a, o, s, c) {
	let l = A("h-renderer-engine"), u = e, d = n, f = t;
	return D(), x(f, {
		class: ue([r.isSelected && !r.isHover ? "canvas-item-selected" : "canvas-item"]),
		onMouseover: i[0] ||= (e) => r.isHover = !0,
		onMouseleave: i[1] ||= (e) => r.isHover = !1
	}, {
		default: F(() => [T(l, { schemas: r.schemas }, null, 8, ["schemas"]), r.isHover ? (D(), x(d, {
			key: 0,
			class: "justify-end q-pa-none"
		}, {
			default: F(() => [
				T(u, {
					flat: "",
					round: "",
					size: "sm",
					color: "red",
					icon: "mdi-delete",
					onClick: r.onDelete
				}, null, 8, ["onClick"]),
				T(u, {
					flat: "",
					round: "",
					size: "sm",
					color: "accent",
					icon: "bookmark"
				}),
				T(u, {
					flat: "",
					round: "",
					size: "sm",
					color: "primary",
					icon: "share"
				})
			]),
			_: 1
		})) : se("", !0)]),
		_: 1
	}, 8, ["class"]);
}], ["__scopeId", "data-v-8129af03"]]), en = /*#__PURE__*/ G(E({
	name: "HCanvasContainer",
	components: {
		Draggable: H,
		HCanvasElement: Z,
		HCanvasLayout: J
	},
	setup(e) {
		let t = U(), { canvasElements: n } = t;
		return {
			isEmptyCanvas: b(() => t.isEmptyCanvas),
			canvasElements: n,
			onSelectedItem: (e) => {
				t.selectElement(e);
			}
		};
	}
}), [["render", function(e, t, n, r, i, a) {
	let o = Z, s = A("draggable"), c = J;
	return D(), x(c, null, {
		default: F(() => [T(s, {
			"item-key": "id",
			list: e.canvasElements,
			animation: 300,
			group: "widgetGroup",
			class: "canvas-container"
		}, ce({
			item: F(({ element: t }) => [(D(), x(o, {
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
			fn: F(() => [t[0] ||= C("div", { class: "row text-center canvas-container" }, [C("div", { class: "col-12 self-center text-h6 text-weight-medium text-grey-5" }, "从左侧拖拽或点击来添加字段")], -1)]),
			key: "0"
		} : void 0]), 1032, ["list"])]),
		_: 1
	});
}], ["__scopeId", "data-v-768a54ef"]]), Q = {
	HideBottomSpace: "hide-bottom-space",
	ItemAligned: "item-aligned"
}, tn = { class: "q-gutter-y-sm column" }, nn = { class: "q-gutter-y-sm column" }, rn = /* @__PURE__ */ E({
	name: "HDatePanel",
	components: {
		HExpansionItem: Y,
		HSwitch: B,
		HTextField: V
	},
	__name: "HDatePanel",
	props: { schema: {} },
	setup(e) {
		let t = e, n = Q, r = b(() => t.schema.attrs), i = b(() => t.schema.models);
		return (e, t) => {
			let a = d;
			return D(), x(a, { bordered: "" }, {
				default: F(() => [
					T(N(Y), {
						icon: "mdi-information",
						label: "常规",
						"default-opened": ""
					}, {
						default: F(() => [T(N(V), {
							modelValue: i.value.modelValue.name,
							"onUpdate:modelValue": t[0] ||= (e) => i.value.modelValue.name = e,
							dense: "",
							label: "名称"
						}, null, 8, ["modelValue"]), T(N(V), {
							modelValue: r.value.label,
							"onUpdate:modelValue": t[1] ||= (e) => r.value.label = e,
							dense: "",
							label: "Label"
						}, null, 8, ["modelValue"])]),
						_: 1
					}),
					T(N(Y), {
						icon: "mdi-eject-circle",
						label: "状态"
					}, {
						default: F(() => [C("div", tn, [T(N(B), {
							modelValue: r.value.disable,
							"onUpdate:modelValue": t[2] ||= (e) => r.value.disable = e,
							label: "Disable"
						}, null, 8, ["modelValue"]), T(N(B), {
							modelValue: r.value.readonly,
							"onUpdate:modelValue": t[3] ||= (e) => r.value.readonly = e,
							label: "Readonly"
						}, null, 8, ["modelValue"])])]),
						_: 1
					}),
					T(N(Y), {
						icon: "mdi-image-edit",
						label: "外观"
					}, {
						default: F(() => [C("div", nn, [
							T(N(B), {
								modelValue: r.value.dark,
								"onUpdate:modelValue": t[4] ||= (e) => r.value.dark = e,
								label: "Dark"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.filled,
								"onUpdate:modelValue": t[5] ||= (e) => r.value.filled = e,
								label: "Filled"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.outlined,
								"onUpdate:modelValue": t[6] ||= (e) => r.value.outlined = e,
								label: "Outlined"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.borderless,
								"onUpdate:modelValue": t[7] ||= (e) => r.value.borderless = e,
								label: "Borderless"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.standout,
								"onUpdate:modelValue": t[8] ||= (e) => r.value.standout = e,
								label: "Standout"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value[N(n).HideBottomSpace],
								"onUpdate:modelValue": t[9] ||= (e) => r.value[N(n).HideBottomSpace] = e,
								label: "Hide Bottom Space"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.rounded,
								"onUpdate:modelValue": t[10] ||= (e) => r.value.rounded = e,
								label: "Rounded"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.square,
								"onUpdate:modelValue": t[11] ||= (e) => r.value.square = e,
								label: "Square"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.dense,
								"onUpdate:modelValue": t[12] ||= (e) => r.value.dense = e,
								label: "Dense"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value[N(n).ItemAligned],
								"onUpdate:modelValue": t[13] ||= (e) => r.value[N(n).ItemAligned] = e,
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
}), an = { class: "q-gutter-y-sm column" }, on = { class: "q-gutter-y-sm column" }, sn = /* @__PURE__ */ E({
	name: "HPasswordPanel",
	components: {
		HExpansionItem: Y,
		HSwitch: B,
		HTextField: V
	},
	__name: "HPasswordPanel",
	props: { schema: {} },
	setup(e) {
		let t = e, n = Q, r = b(() => t.schema.attrs), i = b(() => t.schema.models);
		return (e, t) => {
			let a = d;
			return D(), x(a, { bordered: "" }, {
				default: F(() => [
					T(N(Y), {
						icon: "mdi-information",
						label: "常规",
						"default-opened": ""
					}, {
						default: F(() => [T(N(V), {
							modelValue: i.value.modelValue.name,
							"onUpdate:modelValue": t[0] ||= (e) => i.value.modelValue.name = e,
							dense: "",
							label: "名称"
						}, null, 8, ["modelValue"]), T(N(V), {
							modelValue: r.value.label,
							"onUpdate:modelValue": t[1] ||= (e) => r.value.label = e,
							dense: "",
							label: "Label"
						}, null, 8, ["modelValue"])]),
						_: 1
					}),
					T(N(Y), {
						icon: "mdi-eject-circle",
						label: "状态"
					}, {
						default: F(() => [C("div", an, [T(N(B), {
							modelValue: r.value.disable,
							"onUpdate:modelValue": t[2] ||= (e) => r.value.disable = e,
							label: "Disable"
						}, null, 8, ["modelValue"]), T(N(B), {
							modelValue: r.value.readonly,
							"onUpdate:modelValue": t[3] ||= (e) => r.value.readonly = e,
							label: "Readonly"
						}, null, 8, ["modelValue"])])]),
						_: 1
					}),
					T(N(Y), {
						icon: "mdi-image-edit",
						label: "外观"
					}, {
						default: F(() => [C("div", on, [
							T(N(B), {
								modelValue: r.value.dark,
								"onUpdate:modelValue": t[4] ||= (e) => r.value.dark = e,
								label: "Dark"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.filled,
								"onUpdate:modelValue": t[5] ||= (e) => r.value.filled = e,
								label: "Filled"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.outlined,
								"onUpdate:modelValue": t[6] ||= (e) => r.value.outlined = e,
								label: "Outlined"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.borderless,
								"onUpdate:modelValue": t[7] ||= (e) => r.value.borderless = e,
								label: "Borderless"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.standout,
								"onUpdate:modelValue": t[8] ||= (e) => r.value.standout = e,
								label: "Standout"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value[N(n).HideBottomSpace],
								"onUpdate:modelValue": t[9] ||= (e) => r.value[N(n).HideBottomSpace] = e,
								label: "Hide Bottom Space"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.rounded,
								"onUpdate:modelValue": t[10] ||= (e) => r.value.rounded = e,
								label: "Rounded"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.square,
								"onUpdate:modelValue": t[11] ||= (e) => r.value.square = e,
								label: "Square"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.dense,
								"onUpdate:modelValue": t[12] ||= (e) => r.value.dense = e,
								label: "Dense"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value[N(n).ItemAligned],
								"onUpdate:modelValue": t[13] ||= (e) => r.value[N(n).ItemAligned] = e,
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
}), cn = /*#__PURE__*/ G(E({
	name: "HConditionVariable",
	components: {
		HExpansionItem: Y,
		HTextField: V
	},
	setup(e) {
		let { condition: t } = U(), n = [{
			align: "center",
			name: "label",
			field: "calories",
			label: "标签"
		}, {
			align: "center",
			name: "value",
			field: "fat",
			label: "值"
		}], r = O([{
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
}), [["render", function(e, t, n, r, i, a) {
	let o = A("h-text-field"), s = l, c = m, u = ne, d = ae, f = ee, p = Y;
	return D(), x(p, {
		icon: "mdi-variable",
		label: "流程变量"
	}, {
		default: F(() => [T(o, {
			modelValue: e.condition.variable,
			"onUpdate:modelValue": t[0] ||= (t) => e.condition.variable = t,
			dense: "",
			label: "变量名称"
		}, null, 8, ["modelValue"]), T(f, {
			rows: e.tableRows,
			columns: e.tableColumns,
			"row-key": "name",
			dense: "",
			flat: "",
			bordered: "",
			"hide-pagination": "",
			"card-container-class": "q-ml-2"
		}, {
			body: F((t) => [T(d, { props: t }, {
				default: F(() => [T(u, {
					key: "label",
					props: t
				}, {
					default: F(() => [w(M(t.row.label) + " ", 1), T(c, {
						modelValue: t.row.label,
						"onUpdate:modelValue": [(e) => t.row.label = e, e.onModify],
						title: "修改标签",
						buttons: "",
						"label-set": "确定",
						"label-cancel": "取消"
					}, {
						default: F((e) => [T(s, {
							modelValue: e.value,
							"onUpdate:modelValue": (t) => e.value = t,
							dense: "",
							autofocus: ""
						}, null, 8, ["modelValue", "onUpdate:modelValue"])]),
						_: 1
					}, 8, ["modelValue", "onUpdate:modelValue"])]),
					_: 2
				}, 1032, ["props"]), T(u, {
					key: "value",
					props: t
				}, {
					default: F(() => [w(M(t.row.value), 1)]),
					_: 2
				}, 1032, ["props"])]),
				_: 2
			}, 1032, ["props"])]),
			_: 1
		}, 8, ["rows", "columns"])]),
		_: 1
	});
}]]), ln = /*#__PURE__*/ G(E({
	name: "HSheetPanel",
	components: { HConditionVariable: cn }
}), [["render", function(e, t, n, r, i, a) {
	let o = cn, s = d;
	return D(), x(s, { bordered: "" }, {
		default: F(() => [T(o)]),
		_: 1
	});
}]]), un = { class: "q-gutter-y-sm column" }, dn = { class: "q-gutter-y-sm column" }, er = /* @__PURE__ */ E({
	name: "HTextareaPanel",
	components: {
		HExpansionItem: Y,
		HSwitch: B,
		HTextField: V
	},
	__name: "HTextareaPanel",
	props: { schema: {} },
	setup(e) {
		let t = e, n = Q, r = b(() => t.schema.attrs), i = b(() => t.schema.models);
		return (e, t) => {
			let a = d;
			return D(), x(a, { bordered: "" }, {
				default: F(() => [
					T(N(Y), {
						icon: "mdi-information",
						label: "常规",
						"default-opened": ""
					}, {
						default: F(() => [T(N(V), {
							modelValue: i.value.modelValue.name,
							"onUpdate:modelValue": t[0] ||= (e) => i.value.modelValue.name = e,
							dense: "",
							label: "名称"
						}, null, 8, ["modelValue"]), T(N(V), {
							modelValue: r.value.label,
							"onUpdate:modelValue": t[1] ||= (e) => r.value.label = e,
							dense: "",
							label: "Label"
						}, null, 8, ["modelValue"])]),
						_: 1
					}),
					T(N(Y), {
						icon: "mdi-eject-circle",
						label: "状态"
					}, {
						default: F(() => [C("div", un, [T(N(B), {
							modelValue: r.value.disable,
							"onUpdate:modelValue": t[2] ||= (e) => r.value.disable = e,
							label: "Disable"
						}, null, 8, ["modelValue"]), T(N(B), {
							modelValue: r.value.readonly,
							"onUpdate:modelValue": t[3] ||= (e) => r.value.readonly = e,
							label: "Readonly"
						}, null, 8, ["modelValue"])])]),
						_: 1
					}),
					T(N(Y), {
						icon: "mdi-image-edit",
						label: "外观"
					}, {
						default: F(() => [C("div", dn, [
							T(N(B), {
								modelValue: r.value.dark,
								"onUpdate:modelValue": t[4] ||= (e) => r.value.dark = e,
								label: "Dark"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.filled,
								"onUpdate:modelValue": t[5] ||= (e) => r.value.filled = e,
								label: "Filled"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.outlined,
								"onUpdate:modelValue": t[6] ||= (e) => r.value.outlined = e,
								label: "Outlined"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.borderless,
								"onUpdate:modelValue": t[7] ||= (e) => r.value.borderless = e,
								label: "Borderless"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.standout,
								"onUpdate:modelValue": t[8] ||= (e) => r.value.standout = e,
								label: "Standout"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value[N(n).HideBottomSpace],
								"onUpdate:modelValue": t[9] ||= (e) => r.value[N(n).HideBottomSpace] = e,
								label: "Hide Bottom Space"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.rounded,
								"onUpdate:modelValue": t[10] ||= (e) => r.value.rounded = e,
								label: "Rounded"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.square,
								"onUpdate:modelValue": t[11] ||= (e) => r.value.square = e,
								label: "Square"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.dense,
								"onUpdate:modelValue": t[12] ||= (e) => r.value.dense = e,
								label: "Dense"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value[N(n).ItemAligned],
								"onUpdate:modelValue": t[13] ||= (e) => r.value[N(n).ItemAligned] = e,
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
}), tr = { class: "q-gutter-y-sm column" }, nr = { class: "q-gutter-y-sm column" }, rr = /* @__PURE__ */ E({
	name: "HTextFieldPanel",
	components: {
		HExpansionItem: Y,
		HSwitch: B,
		HTextField: V
	},
	__name: "HTextFieldPanel",
	props: { schema: {} },
	setup(e) {
		let t = e, n = Q, r = b(() => t.schema.attrs), i = b(() => t.schema.models);
		return (e, t) => {
			let a = d;
			return D(), x(a, { bordered: "" }, {
				default: F(() => [
					T(N(Y), {
						icon: "mdi-information",
						label: "常规",
						"default-opened": ""
					}, {
						default: F(() => [T(N(V), {
							modelValue: i.value.modelValue.name,
							"onUpdate:modelValue": t[0] ||= (e) => i.value.modelValue.name = e,
							dense: "",
							label: "名称"
						}, null, 8, ["modelValue"]), T(N(V), {
							modelValue: r.value.label,
							"onUpdate:modelValue": t[1] ||= (e) => r.value.label = e,
							dense: "",
							label: "Label"
						}, null, 8, ["modelValue"])]),
						_: 1
					}),
					T(N(Y), {
						icon: "mdi-eject-circle",
						label: "状态"
					}, {
						default: F(() => [C("div", tr, [T(N(B), {
							modelValue: r.value.disable,
							"onUpdate:modelValue": t[2] ||= (e) => r.value.disable = e,
							label: "Disable"
						}, null, 8, ["modelValue"]), T(N(B), {
							modelValue: r.value.readonly,
							"onUpdate:modelValue": t[3] ||= (e) => r.value.readonly = e,
							label: "Readonly"
						}, null, 8, ["modelValue"])])]),
						_: 1
					}),
					T(N(Y), {
						icon: "mdi-image-edit",
						label: "外观"
					}, {
						default: F(() => [C("div", nr, [
							T(N(B), {
								modelValue: r.value.dark,
								"onUpdate:modelValue": t[4] ||= (e) => r.value.dark = e,
								label: "Dark"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.filled,
								"onUpdate:modelValue": t[5] ||= (e) => r.value.filled = e,
								label: "Filled"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.outlined,
								"onUpdate:modelValue": t[6] ||= (e) => r.value.outlined = e,
								label: "Outlined"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.borderless,
								"onUpdate:modelValue": t[7] ||= (e) => r.value.borderless = e,
								label: "Borderless"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.standout,
								"onUpdate:modelValue": t[8] ||= (e) => r.value.standout = e,
								label: "Standout"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value[N(n).HideBottomSpace],
								"onUpdate:modelValue": t[9] ||= (e) => r.value[N(n).HideBottomSpace] = e,
								label: "Hide Bottom Space"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.rounded,
								"onUpdate:modelValue": t[10] ||= (e) => r.value.rounded = e,
								label: "Rounded"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.square,
								"onUpdate:modelValue": t[11] ||= (e) => r.value.square = e,
								label: "Square"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value.dense,
								"onUpdate:modelValue": t[12] ||= (e) => r.value.dense = e,
								label: "Dense"
							}, null, 8, ["modelValue"]),
							T(N(B), {
								modelValue: r.value[N(n).ItemAligned],
								"onUpdate:modelValue": t[13] ||= (e) => r.value[N(n).ItemAligned] = e,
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
}), ir = { class: "q-gutter-y-sm column" }, ar = { class: "q-gutter-y-sm column" }, or = /* @__PURE__ */ E({
	name: "HGeneratorLayout",
	components: {
		HSheetPanel: ln,
		HFormInformation: K,
		DATE_PICKER: rn,
		PASSWORD: sn,
		TEXT_AREA: er,
		TEXT_FIELD: rr,
		TIME_PICKER: /* @__PURE__ */ E({
			name: "HTimePanel",
			components: {
				HExpansionItem: Y,
				HSwitch: B,
				HTextField: V
			},
			__name: "HTimePanel",
			props: { schema: {} },
			setup(e) {
				let t = e, n = Q, r = b(() => t.schema.attrs), i = b(() => t.schema.models);
				return (e, t) => {
					let a = d;
					return D(), x(a, { bordered: "" }, {
						default: F(() => [
							T(N(Y), {
								icon: "mdi-information",
								label: "常规",
								"default-opened": ""
							}, {
								default: F(() => [T(N(V), {
									modelValue: i.value.modelValue.name,
									"onUpdate:modelValue": t[0] ||= (e) => i.value.modelValue.name = e,
									dense: "",
									label: "名称"
								}, null, 8, ["modelValue"]), T(N(V), {
									modelValue: r.value.label,
									"onUpdate:modelValue": t[1] ||= (e) => r.value.label = e,
									dense: "",
									label: "Label"
								}, null, 8, ["modelValue"])]),
								_: 1
							}),
							T(N(Y), {
								icon: "mdi-eject-circle",
								label: "状态"
							}, {
								default: F(() => [C("div", ir, [T(N(B), {
									modelValue: r.value.disable,
									"onUpdate:modelValue": t[2] ||= (e) => r.value.disable = e,
									label: "Disable"
								}, null, 8, ["modelValue"]), T(N(B), {
									modelValue: r.value.readonly,
									"onUpdate:modelValue": t[3] ||= (e) => r.value.readonly = e,
									label: "Readonly"
								}, null, 8, ["modelValue"])])]),
								_: 1
							}),
							T(N(Y), {
								icon: "mdi-image-edit",
								label: "外观"
							}, {
								default: F(() => [C("div", ar, [
									T(N(B), {
										modelValue: r.value.dark,
										"onUpdate:modelValue": t[4] ||= (e) => r.value.dark = e,
										label: "Dark"
									}, null, 8, ["modelValue"]),
									T(N(B), {
										modelValue: r.value.filled,
										"onUpdate:modelValue": t[5] ||= (e) => r.value.filled = e,
										label: "Filled"
									}, null, 8, ["modelValue"]),
									T(N(B), {
										modelValue: r.value.outlined,
										"onUpdate:modelValue": t[6] ||= (e) => r.value.outlined = e,
										label: "Outlined"
									}, null, 8, ["modelValue"]),
									T(N(B), {
										modelValue: r.value.borderless,
										"onUpdate:modelValue": t[7] ||= (e) => r.value.borderless = e,
										label: "Borderless"
									}, null, 8, ["modelValue"]),
									T(N(B), {
										modelValue: r.value.standout,
										"onUpdate:modelValue": t[8] ||= (e) => r.value.standout = e,
										label: "Standout"
									}, null, 8, ["modelValue"]),
									T(N(B), {
										modelValue: r.value[N(n).HideBottomSpace],
										"onUpdate:modelValue": t[9] ||= (e) => r.value[N(n).HideBottomSpace] = e,
										label: "Hide Bottom Space"
									}, null, 8, ["modelValue"]),
									T(N(B), {
										modelValue: r.value.rounded,
										"onUpdate:modelValue": t[10] ||= (e) => r.value.rounded = e,
										label: "Rounded"
									}, null, 8, ["modelValue"]),
									T(N(B), {
										modelValue: r.value.square,
										"onUpdate:modelValue": t[11] ||= (e) => r.value.square = e,
										label: "Square"
									}, null, 8, ["modelValue"]),
									T(N(B), {
										modelValue: r.value.dense,
										"onUpdate:modelValue": t[12] ||= (e) => r.value.dense = e,
										label: "Dense"
									}, null, 8, ["modelValue"]),
									T(N(B), {
										modelValue: r.value[N(n).ItemAligned],
										"onUpdate:modelValue": t[13] ||= (e) => r.value[N(n).ItemAligned] = e,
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
		let n = U(), { isInformationPanel: r, currentSchema: i, currentPanel: a } = rt(n), o = j("info"), s = j("display");
		return (e, n) => {
			let c = _, l = te, u = h, d = v, f = y, p = t;
			return N(r) ? (D(), x(p, { key: 0 }, {
				default: F(() => [
					T(l, {
						modelValue: o.value,
						"onUpdate:modelValue": n[0] ||= (e) => o.value = e,
						dense: "",
						class: "text-grey",
						"active-color": "primary",
						"indicator-color": "primary",
						align: "justify",
						"narrow-indicator": ""
					}, {
						default: F(() => [T(c, {
							name: "info",
							label: "信息"
						})]),
						_: 1
					}, 8, ["modelValue"]),
					T(u),
					T(f, {
						modelValue: o.value,
						"onUpdate:modelValue": n[1] ||= (e) => o.value = e,
						animated: ""
					}, {
						default: F(() => [T(d, { name: "info" }, {
							default: F(() => [T(N(K))]),
							_: 1
						})]),
						_: 1
					}, 8, ["modelValue"])
				]),
				_: 1
			})) : (D(), x(p, { key: 1 }, {
				default: F(() => [
					T(l, {
						modelValue: s.value,
						"onUpdate:modelValue": n[2] ||= (e) => s.value = e,
						dense: "",
						class: "text-grey",
						"active-color": "primary",
						"indicator-color": "primary",
						align: "justify",
						"narrow-indicator": ""
					}, {
						default: F(() => [T(c, {
							name: "display",
							label: "显示"
						}), T(c, {
							name: "sheet",
							label: "表单"
						})]),
						_: 1
					}, 8, ["modelValue"]),
					T(u),
					T(f, {
						modelValue: s.value,
						"onUpdate:modelValue": n[3] ||= (e) => s.value = e,
						animated: ""
					}, {
						default: F(() => [T(d, {
							name: "display",
							class: "q-pa-none"
						}, {
							default: F(() => [(D(), x(nt(N(a)), { schema: N(i) }, null, 8, ["schema"]))]),
							_: 1
						}), T(d, {
							name: "sheet",
							class: "q-pa-none"
						}, {
							default: F(() => [T(N(ln))]),
							_: 1
						})]),
						_: 1
					}, 8, ["modelValue"])
				]),
				_: 1
			}));
		};
	}
}), sr = E({
	name: "HWidgetPanel",
	components: { Draggable: H },
	setup() {
		let e = z, t = U(), n = (e) => R.create(e);
		return {
			widgetGroups: e,
			cloneWidget: n,
			addWidget: (e) => {
				let r = n(e);
				t.addElement(r);
			}
		};
	}
}), cr = { class: "widget-list" }, lr = { class: "widget-title" }, ur = ["onClick"], dr = { class: "widget-body" }, ei = /*#__PURE__*/ G(sr, [["render", function(e, t, n, r, i, a) {
	let o = c, s = A("draggable");
	return D(), S("div", cr, [(D(!0), S(oe, null, tt(e.widgetGroups, (t, n) => (D(), S("div", { key: n }, [C("div", lr, M(t.title), 1), T(s, {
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
		item: F(({ element: t }) => [C("div", {
			class: "widget-item",
			onClick: (n) => e.addWidget(t)
		}, [C("div", dr, [T(o, { name: t.icon }, null, 8, ["name"]), w(" " + M(t.title), 1)])], 8, ur)]),
		_: 1
	}, 8, [
		"modelValue",
		"onUpdate:modelValue",
		"clone"
	])]))), 128))]);
}], ["__scopeId", "data-v-ae3d4bd2"]]), $ = /*#__PURE__*/ G(E({
	name: "HDynamicForms",
	components: {
		HWidgetPanel: ei,
		HPropertyPanel: or,
		HCanvasContainer: en,
		HFormPreviewDialog: X,
		HFormUploadDialog: q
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
		let n = O(!1), r = O(!1), i = O(!1), a = O(!1), o = W(), s = U();
		return P(() => e.item, (t) => {
			o.init(e.instance), s.loading(t);
		}, {
			deep: !0,
			immediate: !0
		}), P(() => s.isClosed, (e) => {
			e && t("close");
		}), et(() => {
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
}), [["render", function(t, n, r, i, o, c) {
	let l = e, d = ie, f = re, p = s, m = ei, h = a, g = or, _ = en, v = X, y = q, ee = u;
	return D(), x(ee, {
		view: "lHr LpR lfr",
		container: t.container,
		class: "bg-grey-2",
		style: de(`height: ${t.height}`)
	}, {
		default: F(() => [
			T(p, {
				bordered: "",
				class: "text-primary bg-white"
			}, {
				default: F(() => [T(f, null, {
					default: F(() => [
						T(l, {
							dense: "",
							flat: "",
							round: "",
							icon: "menu",
							onClick: n[0] ||= (e) => t.leftDrawerOpen = !t.leftDrawerOpen
						}),
						T(d, null, {
							default: F(() => [w(M(t.title), 1)]),
							_: 1
						}),
						T(l, {
							flat: "",
							round: "",
							dense: "",
							icon: "mdi-eye",
							class: "q-mr-xs",
							onClick: n[1] ||= (e) => t.openPreview = !0
						}),
						T(l, {
							flat: "",
							round: "",
							dense: "",
							icon: "mdi-cloud-upload",
							onClick: n[2] ||= (e) => t.openUpload = !0
						})
					]),
					_: 1
				})]),
				_: 1
			}),
			T(h, {
				"show-if-above": "",
				modelValue: t.leftDrawerOpen,
				"onUpdate:modelValue": n[3] ||= (e) => t.leftDrawerOpen = e,
				side: "left",
				behavior: "desktop",
				bordered: ""
			}, {
				default: F(() => [T(m)]),
				_: 1
			}, 8, ["modelValue"]),
			T(h, {
				"show-if-above": "",
				modelValue: t.rightDrawerOpen,
				"onUpdate:modelValue": n[4] ||= (e) => t.rightDrawerOpen = e,
				side: "right",
				behavior: "desktop",
				bordered: ""
			}, {
				default: F(() => [T(g)]),
				_: 1
			}, 8, ["modelValue"]),
			T(_),
			T(v, {
				modelValue: t.openPreview,
				"onUpdate:modelValue": n[5] ||= (e) => t.openPreview = e
			}, null, 8, ["modelValue"]),
			T(y, {
				modelValue: t.openUpload,
				"onUpdate:modelValue": n[6] ||= (e) => t.openUpload = e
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
export { Q as Attributes, R as ElementUtils, $ as HDynamicForms, at as Swal, z as WIDGET_DEFINITIONS, ni as default, st as toast };
