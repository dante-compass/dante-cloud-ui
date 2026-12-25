import { Fragment as e, computed as t, createElementBlock as n, createVNode as r, defineComponent as i, h, openBlock as o, reactive as s, renderList as c, resolveComponent as l, watch as u } from "vue";
import { nanoid as d } from "nanoid";
import { cloneDeep as f, isEmpty as p } from "lodash-es";
import { QIcon as m, QInput as a, QItem as g, QItemSection as _, QList as v } from "quasar";
var y = (e, t, n) => {
	let r = ((e) => "onUpdate:" + e)(e), i = ((e) => "update:" + e)(e), h = {};
	return h[e] = t[e], h[r] = (e) => {
		n.emit(i, e);
	}, { ...h };
}, b = (e, t, n) => {
	let r = {};
	return Object.keys(e).forEach((e) => {
		let i = y(e, t, n);
		r = Object.assign(r, i);
	}), r;
}, x = (e, t, n) => e.map((e) => {
	let r = e.children ? e.children : [], i = e.models ? e.models : {}, o = {};
	return i && (o = b(i, t, n)), e.children ? h(l(e.tag), {
		...e.attrs,
		...o
	}, () => x(r, t, n)) : h(l(e.tag), {
		...e.attrs,
		...o
	}, e.text ? () => e.text : () => {});
}), 
// src/lib/settings/schema.ts
S = {
	TEXT_FIELD: {
		name: "TEXT_FIELD",
		schema: {
			title: "单行文本",
			tag: "q-input",
			attrs: {
				outlined: !0,
				"bottom-slots": !0,
				label: "单行文本",
				type: "text"
			},
			models: { modelValue: {
				name: "",
				type: "String"
			} }
		}
	},
	TEXT_AREA: {
		name: "TEXT_AREA",
		schema: {
			title: "多行文本",
			tag: "q-input",
			attrs: {
				outlined: !0,
				"bottom-slots": !0,
				label: "多行文本",
				type: "textarea"
			},
			models: { modelValue: {
				name: "",
				type: "String"
			} }
		}
	},
	PASSWORD: {
		name: "PASSWORD",
		schema: {
			title: "密码输入",
			tag: "q-input",
			attrs: {
				filled: !0,
				label: "密码输入",
				type: "password"
			},
			models: { modelValue: {
				name: "",
				type: "String"
			} }
		}
	},
	DATE_PICKER: {
		name: "DATE_PICKER",
		schema: {
			title: "日期选择",
			tag: "q-input",
			attrs: {
				filled: !0,
				label: "日期选择",
				"stack-label": !0,
				type: "date"
			},
			models: { modelValue: {
				name: "",
				type: "String"
			} }
		}
	},
	TIME_PICKER: {
		name: "TIME_PICKER",
		schema: {
			title: "时间选择",
			tag: "q-input",
			attrs: {
				filled: !0,
				label: "时间选择",
				"stack-label": !0,
				type: "time"
			},
			models: { modelValue: {
				name: "",
				type: "String"
			} }
		}
	},
	SLIDER: {
		name: "SLIDER",
		schema: {
			title: "滑块",
			tag: "q-input",
			attrs: {
				rounded: !0,
				filled: !0,
				label: "Rounded filled"
			},
			models: { modelValue: {
				name: "",
				type: "String"
			} }
		}
	},
	RANGE_SLIDER: {
		name: "RANGE_SLIDER",
		schema: {
			title: "范围滑块",
			tag: "q-input",
			attrs: {
				rounded: !0,
				filled: !0,
				label: "Rounded filled"
			},
			models: { modelValue: {
				name: "",
				type: "String"
			} }
		}
	},
	CHECKBOX: {
		name: "CHECKBOX",
		schema: {
			title: "复选框",
			tag: "q-input",
			attrs: {
				rounded: !0,
				filled: !0,
				label: "Rounded filled"
			},
			models: { modelValue: {
				name: "",
				type: "String"
			} }
		}
	},
	SWITCHS: {
		name: "SWITCHS",
		schema: {
			title: "开关",
			tag: "q-input",
			attrs: {
				rounded: !0,
				filled: !0,
				label: "Rounded filled"
			},
			models: { modelValue: {
				name: "",
				type: "String"
			} }
		}
	},
	SELECT_SINGLE: {
		name: "SELECT_SINGLE",
		schema: {
			title: "单项下拉",
			tag: "q-input",
			attrs: {
				rounded: !0,
				filled: !0,
				label: "Rounded filled"
			},
			models: {}
		}
	},
	COMBOBOX: {
		name: "COMBOBOX",
		schema: {
			title: "组合框",
			tag: "q-input",
			attrs: {
				rounded: !0,
				filled: !0,
				label: "Rounded filled"
			},
			models: {}
		}
	},
	COLOR_PICKER: {
		name: "COLOR_PICKER",
		schema: {
			title: "颜色选择",
			tag: "q-input",
			attrs: {
				rounded: !0,
				filled: !0,
				label: "Rounded filled"
			},
			models: {}
		}
	},
	RADIO: {
		name: "RADIO",
		schema: {
			title: "单选框组",
			tag: "q-input",
			attrs: {
				rounded: !0,
				filled: !0,
				label: "Rounded filled"
			},
			models: {}
		}
	},
	FILE_INPUT: {
		name: "FILE_INPUT",
		schema: {
			title: "上传",
			tag: "q-input",
			attrs: {
				rounded: !0,
				filled: !0,
				label: "Rounded filled"
			},
			models: {}
		}
	},
	IMAGES: {
		name: "IMAGES",
		schema: {
			title: "图片",
			tag: "q-input",
			attrs: {
				rounded: !0,
				filled: !0,
				label: "Rounded filled"
			},
			models: {}
		}
	}
}, 
// src/lib/settings/widgets.ts
C = [
	{
		title: S.TEXT_FIELD.schema.title,
		icon: "mdi-form-textbox",
		name: "TextField",
		document: "https://quasar.dev/vue-components/input",
		schemaName: S.TEXT_FIELD.name
	},
	{
		title: S.TEXT_AREA.schema.title,
		icon: "mdi-form-textarea",
		name: "TextArea",
		document: "https://quasar.dev/vue-components/input",
		schemaName: S.TEXT_AREA.name
	},
	{
		title: S.PASSWORD.schema.title,
		icon: "mdi-form-textbox-password",
		name: "Password",
		document: "https://quasar.dev/vue-components/input",
		schemaName: S.PASSWORD.name
	}
], w = [
	{
		title: S.DATE_PICKER.schema.title,
		icon: "mdi-calendar",
		name: "Date",
		document: "https://quasar.dev/vue-components/input",
		schemaName: S.DATE_PICKER.name
	},
	{
		title: S.TIME_PICKER.schema.title,
		icon: "mdi-clock-outline",
		name: "Time",
		document: "https://quasar.dev/vue-components/input",
		schemaName: S.TIME_PICKER.name
	},
	{
		title: S.SLIDER.schema.title,
		icon: "mdi-tune-variant",
		name: "Slider",
		document: "https://vuetifyjs.com/zh-Hans/components/sliders/",
		schemaName: S.SLIDER.name
	},
	{
		title: S.RANGE_SLIDER.schema.title,
		icon: "mdi-valve-closed",
		name: "Range_Slider",
		document: "https://vuetifyjs.com/zh-Hans/components/sliders/",
		schemaName: S.RANGE_SLIDER.name
	},
	{
		title: S.CHECKBOX.schema.title,
		icon: "mdi-checkbox-marked",
		name: "Checkbox",
		document: "https://vuetifyjs.com/zh-Hans/components/checkboxes/",
		schemaName: S.CHECKBOX.name
	},
	{
		title: S.SWITCHS.schema.title,
		icon: "mdi-toggle-switch",
		name: "Switch",
		document: "https://vuetifyjs.com/zh-Hans/components/switches/",
		schemaName: S.SWITCHS.name
	},
	{
		title: S.SELECT_SINGLE.schema.title,
		icon: "mdi-form-dropdown",
		name: "Select",
		document: "https://vuetifyjs.com/zh-Hans/components/selects/",
		schemaName: S.SELECT_SINGLE.name
	},
	{
		title: S.COMBOBOX.schema.title,
		icon: "mdi-vector-difference-ab",
		name: "Combobox",
		document: "https://vuetifyjs.com/zh-Hans/components/combobox/",
		schemaName: S.COMBOBOX.name
	},
	{
		title: S.RADIO.schema.title,
		icon: "mdi-checkbox-marked-circle",
		name: "Select",
		document: "https://vuetifyjs.com/zh-Hans/components/selection-controls/",
		schemaName: S.RADIO.name
	},
	{
		title: S.COLOR_PICKER.schema.title,
		icon: "mdi-calendar",
		name: "Select",
		document: "https://vuetifyjs.com/zh-Hans/components/color-pickers/",
		schemaName: S.COLOR_PICKER.name
	},
	{
		title: S.FILE_INPUT.schema.title,
		icon: "mdi-calendar",
		name: "Select",
		document: "https://vuetifyjs.com/zh-Hans/components/file-inputs/",
		schemaName: S.FILE_INPUT.name
	},
	{
		title: S.IMAGES.schema.title,
		icon: "mdi-file-image",
		name: "Image",
		document: "https://vuetifyjs.com/zh-Hans/components/images/",
		schemaName: S.IMAGES.name
	}
], T = [{
	title: "输入型组件",
	list: C
}, {
	title: "选择型组件",
	list: w
}], E = class e {
	static instance = new e();
	constructor() {}
	static getInstance() {
		return this.instance;
	}
	generateShortId() {
		return d();
	}
	getDefinition(e) {
		return S[e];
	}
	setIdentityValues(e, t) {
		let n = t + "_" + this.generateShortId();
		e.id = n, e.config.formId = n, e.config.renderKey = +/* @__PURE__ */ new Date();
	}
	setElementValues(e, t, n) {
		let r = {
			id: "",
			config: {},
			schema: {}
		};
		return this.setIdentityValues(r, t), r.config.name = t, r.config.panel = n, r.schema = f(e), r;
	}
	create(e) {
		let t = this.getDefinition(e.schemaName), n = t.schema, r = t.name, i = e.name;
		return this.setElementValues(n, i, r);
	}
	clone(e) {
		let t = f(e);
		return this.setIdentityValues(t, e.config.name), t;
	}
}.getInstance(), 
// src/components/HRendererEngine.vue
D = i({
	name: "HRendererEngine",
	props: {
		modelValue: { type: [
			String,
			Number,
			Array,
			Object
		] },
		schemas: {
			type: Array,
			default: () => []
		}
	},
	setup(e, t) {
		let n = e.schemas;
		return () => x(n, e, t);
	}
}), O = /*#__PURE__*/ ((e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
})(i({
	name: "HRendererForm",
	props: {
		modelValue: {
			type: Object,
			default: () => ({}),
			required: !0
		},
		elements: {
			type: Array,
			required: !0
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: n }) {
		let r = t({
			get: () => e.modelValue,
			set: (e) => {
				n("update:modelValue", e);
			}
		}), i = (e) => e.schema.models.modelValue, h = (e) => {
			switch (e) {
				case "Number": return 0;
				case "Array": return [];
				case "Object": return {};
				default: return "";
			}
		}, o = s(p(r.value) ? (() => {
			let t = {};
			return e.elements && e.elements.map((e) => {
				let n = i(e);
				n.name && (t[n.name] = h(n.type));
			}), t;
		})() : r.value);
		return u(o, (e) => {
			r.value = { ...e };
		}), {
			getDefaultModel: i,
			modelObject: r,
			state: o
		};
	}
}), [["render", 
// src/components/HRendererForm.vue
function(t, i, h, s, l, u) {
	let d = D;
	return o(!0), n(e, null, c(t.elements, (e) => (o(), n("div", { key: e.id }, [r(d, {
		modelValue: t.state[t.getDefaultModel(e).name],
		"onUpdate:modelValue": (n) => t.state[t.getDefaultModel(e).name] = n,
		schemas: [e.schema]
	}, null, 8, [
		"modelValue",
		"onUpdate:modelValue",
		"schemas"
	])]))), 128);
}]]);
O.install = (e) => {
	e.component(O.name, O);
}, D.install = (e) => {
	e.component(D.name, D);
};
// src/index.ts
var k = [
	m,
	v,
	g,
	_,
	a
], A = [D, O], j = { install: (e) => {
	A.map((t) => e.component(t.name, t)), k.map((t) => e.component(t.name, t));
} };
export { E as ElementUtils, D as HRendererEngine, O as HRendererForm, S as SCHEMA_DEFINITIONS, T as WIDGET_DEFINITIONS, j as default, x as renderSchema };
