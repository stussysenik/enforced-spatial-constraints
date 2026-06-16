import {
	defineConfig,
	presetUno,
	presetIcons,
	presetAttributify,
	transformerDirectives
} from 'unocss';

export default defineConfig({
	presets: [
		presetUno(),
		presetIcons({
			extraProperties: {
				display: 'inline-block',
				'vertical-align': 'middle'
			}
		}),
		presetAttributify()
	],
	transformers: [transformerDirectives()]
});
