import { Tree } from '../lib/declarations';
interface Props {
    items: Tree[];
    label?: string;
    value?: string;
}
type __VLS_ModelProps = {
    modelValue: string;
};
declare const __VLS_export: import('vue').DefineComponent<Props & __VLS_ModelProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: string) => any;
}, string, import('vue').PublicProps, Readonly<Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
