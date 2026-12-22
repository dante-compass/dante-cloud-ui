interface Props {
    trueValue?: boolean | string | number;
    falseValue?: boolean | string | number;
    color?: string;
}
type __VLS_ModelProps = {
    modelValue?: boolean | string | number;
};
declare const __VLS_export: import('vue').DefineComponent<Props & __VLS_ModelProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: string | number | boolean) => any;
}, string, import('vue').PublicProps, Readonly<Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | number | boolean) => any) | undefined;
}>, {
    color: string;
    modelValue: string | number | boolean;
    trueValue: string | number | boolean;
    falseValue: string | number | boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
