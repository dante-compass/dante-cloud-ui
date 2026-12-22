declare const pageNumber: import('vue').ModelRef<number, string, number, number>;
interface Props {
    max?: number;
    maxPage?: number;
}
type __VLS_ModelProps = {
    modelValue: typeof pageNumber['value'];
};
declare const __VLS_export: import('vue').DefineComponent<Props & __VLS_ModelProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: number) => any;
}, string, import('vue').PublicProps, Readonly<Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: number) => any) | undefined;
}>, {
    max: number;
    maxPage: number;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
