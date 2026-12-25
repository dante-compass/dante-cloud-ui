interface Props {
    optionLabel?: string;
    optionValue?: string;
    errorMessage?: string;
}
type __VLS_ModelProps = {
    modelValue?: any;
};
declare const __VLS_export: import('vue').DefineComponent<Props & __VLS_ModelProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: any) => any;
}, string, import('vue').PublicProps, Readonly<Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: any) => any) | undefined;
}>, {
    optionValue: string;
    optionLabel: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
