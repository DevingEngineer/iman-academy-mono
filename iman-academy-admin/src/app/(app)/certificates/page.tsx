import { PageHeader } from '@/src/components/ui/PageHeader'
import { Certificates } from '@/src/modules/certificates'

const CertificatesPage = () => {
	return (
		<>
			<PageHeader
				title='Сертификаты'
				description='Просмотр и учёт выданных студентам сертификатов.'
			/>

			<Certificates />
		</>
	)
}

export default CertificatesPage
