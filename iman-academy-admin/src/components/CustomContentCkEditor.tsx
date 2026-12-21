'use client'

import { CKEditor } from '@ckeditor/ckeditor5-react'
import {
	Bold,
	ClassicEditor,
	Essentials,
	Heading,
	Image,
	ImageCaption,
	ImageResize,
	ImageStyle,
	ImageToolbar,
	ImageUpload,
	Italic,
	Link,
	List,
	Paragraph,
	SourceEditing,
} from 'ckeditor5'

type CustomContentCkEditorProps = {
	value: string
	onChange: (data: string) => void
	disabled?: boolean
}

export default function CustomContentCkEditor({
	value,
	onChange,
	disabled = false,
}: CustomContentCkEditorProps) {
	return (
		<div className='prose max-w-none [&_.ck-editor__editable]:min-h-[400px] [&_.ck-editor__editable]:cursor-text'>
			<CKEditor
				editor={ClassicEditor}
				data={value}
				disabled={disabled}
				onChange={(_, editor) => {
					onChange(editor.getData())
				}}
				config={{
					licenseKey: 'GPL',
					plugins: [
						Essentials,
						Paragraph,
						Bold,
						Italic,
						Link,
						List,
						Heading,
						SourceEditing,
						Image,
						ImageToolbar,
						ImageCaption,
						ImageStyle,
						ImageResize,
						ImageUpload,
					],
					toolbar: [
						'undo',
						'redo',
						'|',
						'heading',
						'|',
						'bold',
						'italic',
						'link',
						'bulletedList',
						'numberedList',
						'|',
						'uploadImage',
						'|',
						'sourceEditing',
					],
					image: {
						toolbar: [
							'imageStyle:inline',
							'imageStyle:block',
							'imageStyle:side',
							'|',
							'toggleImageCaption',
							'imageTextAlternative',
							'|',
							'resizeImage',
						],
					},
				}}
			/>
		</div>
	)
}
