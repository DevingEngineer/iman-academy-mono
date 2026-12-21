import type {
	ButtonColors,
	ButtonSizes,
	ButtonVariants,
} from '@/src/types/button'

export const buttonBaseStyles =
	'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-color_brand_primary focus-visible:ring-offset-2 disabled:cursor-not-allowed' as const

export const buttonSizes: Record<ButtonSizes, string> = {
	lg: 'button-lg py-[15px] px-7 rounded-lg',
	md: 'button-md py-[8.5px] px-4 text-sm rounded-lg',
	sm: 'button-sm py-[7.5px] px-4 text-xs rounded-[4px]',
}

export const buttonVariants: Record<ButtonVariants, string> = {
	contained:
		'border border-transparent active:shadow-[inset_-1px_1px_11.1px_rgba(0,0,0,0.7)] disabled:shadow-none',
	outlined:
		'border bg-transparent active:shadow-[inset_-1px_1px_8.3px_rgba(0,0,0,0.31)] disabled:shadow-none',
}

export const buttonColors: Record<
	ButtonColors,
	Record<ButtonVariants, string>
> = {
	primary: {
		contained:
			'bg-color_button_primary text-color_text_white enabled:hover:bg-color_button_hover enabled:active:bg-color_button_press disabled:bg-color_button_disabled disabled:text-color_text_white',
		outlined:
			'border-color_button_primary text-color_text_primary enabled:hover:border-color_button_hover enabled:active:border-color_button_press disabled:border-color_border_light disabled:text-color_text_secondary',
	},
	success: {
		contained:
			'bg-color_system_success text-color_text_white enabled:hover:brightness-110 enabled:active:brightness-90 disabled:bg-color_bg_gray disabled:text-color_text_secondary disabled:border-color_border_light',
		outlined:
			'border-color_system_success text-color_system_success enabled:hover:bg-color_system_success/10 enabled:active:bg-color_system_success/20 disabled:border-color_border_light disabled:text-color_text_secondary',
	},
	warning: {
		contained:
			'bg-color_brand_accent text-color_text_primary enabled:hover:brightness-110 enabled:active:brightness-90 disabled:bg-color_bg_gray disabled:text-color_text_secondary disabled:border-color_border_light',
		outlined:
			'border-color_brand_accent text-color_text_primary enabled:hover:bg-color_brand_accent/10 enabled:active:bg-color_brand_accent/20 disabled:border-color_border_light disabled:text-color_text_secondary',
	},
	danger: {
		contained:
			'bg-color_system_red text-color_text_white enabled:hover:brightness-110 enabled:active:brightness-90 disabled:bg-color_bg_gray disabled:text-color_text_secondary disabled:border-color_border_light',
		outlined:
			'border-color_system_red text-color_system_red enabled:hover:bg-color_system_red/10 enabled:active:bg-color_system_red/20 disabled:border-color_border_light disabled:text-color_text_secondary',
	},
}
