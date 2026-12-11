import { BannerFormLayout } from '@/src/modules/banners/components/banner-form/BannerFormLayout'

const EditBannerPage = () => {
	return (
		<BannerFormLayout
			title='Редактирование баннера'
			description='Измените информацию и изображение баннера.'
		>
			<p role='status' className='supporting text-color_text_secondary'>
				Данные баннера пока недоступны. API не подключён.
			</p>
		</BannerFormLayout>
	)
}

export default EditBannerPage
