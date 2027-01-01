import { definePreset } from '@primeuix/themes';
import Material from '@primeuix/themes/material';

const PurplePreset = definePreset(Material, {
	semantic: {
		primary: {
			50: '{violet.50}',
			100: '{violet.100}',
			200: '{violet.200}',
			300: '{violet.300}',
			400: '{violet.400}',
			500: '{violet.500}',
			600: '{violet.600}',
			700: '{violet.700}',
			800: '{violet.800}',
			950: '{violet.950}',
		},
		focusRing: {
			width: '2px',
			style: 'solid',
			color: '{primary.500',
			offset: '1px',
		},
		formField: {
			paddingX: '0.75rem',
			paddingY: '0.5rem',
			borderRadius: '{border.radius.md',
			focusRing: {
				width: '2px',
				style: 'solid',
				color: '{primary.500}',
				offset: '0',
			},
			hoverBorderColor: '{primary.400}',
			focusBorderColor: '{primary.500}',
			invalidBorderColor: '{red.500}',
			transitionDuration: '0.15s',
		},
		colorScheme: {
			light: {
				primary: {
					color: '{primary.500}',
					contrastColor: '#ffffff',
					hoverColor: '{primary.600}',
					activeColor: '{primary.700}',
				},
				surface: {
					0: '#ffffff',
					100: '{slate.100}',
					200: '{slate.200}',
					300: '{slate.300}',
					400: '{slate.400}',
					500: '{slate.500}',
					600: '{slate.600}',
					700: '{slate.700}',
					800: '{slate.800}',
					950: '{slate.950}',
				},
				formField: {
					background: '#ffffff',
					disabledBackground: '{surface.100}',
					filledBackground: '{surface-50}',
					borderColor: '{surface-300}',
					color: '{surface-900}',
					placeholderColor: '{surface.500}',
				},
			},
			dark: {
				primary: {
					color: '{primary.400}',
					contrastColor: '{surface-900}',
					hoverColor: '{primary:300',
					activeColor: '{primary:200}',
				},
				surface: {
					0: '#ffffff',
					50: '{zinc.50}',
					100: '{zinc.100}',
					200: '{zinc.200}',
					300: '{zinc.300}',
					400: '{zinc.400}',
					500: '{zinc.500}',
					600: '{zinc..600}',
					700: '{zinc.700}',
					800: '{zinc.800}',
					950: '{zinc.950}',
				},
				formField: {
					background: '{surface.900}',
					disabledBackground: '{surface.800}',
					filledBackground: '{surface.800}',
					borderColor: '{surface.600}',
					color: '{surface.0}',
					placeholderColor: '{surface.400}',
				},
			},
		},
	},
	components: {
		inputnumber: {
			colorScheme: {
				light: {
					button: {
						width: '2rem',
						color: '{surface.500}',
						hoverColor: '{primary.600}',
						activeColor: '{primary.700}',
					},
				},
			},
		},
		datatable: {
			headerCell: {
				selectedColor: '{primary.700}',
			},
			row: {
				selectedColor: '{primary.700}',
				stripedBackground: '{surface.50}',
			},
			bodyCell: {
				selectedBorderColor: '{primary.500}',
			},
			colorScheme: {
				light: {
					headerCell: {
						background: '{surface.50}',
						hoverBackground: '{surface.100}',
						selectedBackground: '{surface.50}',
						color: '{surface.700}',
					},
					row: {
						hoverBackground: '{surface.50}',
						selectedBackground: '{primary.50}',
					},
					footerCell: {
						background: '{surface.50}',
					},
				},
				dark: {
					headerCell: {
						background: '{surface.800}',
						hoverBackground: '{surface.700}',
						selectedBackground:
							'color-mix(in srgb, {primary.400}, transparent 84%)',
						color: '{surface.0}',
					},
					row: {
						hoverBackground: '{surface.800}',
						selectedBackground:
							'color-mix(in srgb, {primary.400}, transparent 84% )',
						stripedBackground: '{surface.900}',
					},
					footerCell: {
						background: '{surface.800}',
					},
				},
			},
		},
	},
});

export default PurplePreset;
