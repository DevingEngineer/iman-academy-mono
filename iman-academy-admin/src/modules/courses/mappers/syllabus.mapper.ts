import type { SyllabusTreeDto } from '@/src/types'
import type { Course, Module } from '../types/course-types'
import { isUuid } from '../utils/is-uuid'

export const mapSyllabusTreeToCourseModules = (
	courseId: string,
	tree: SyllabusTreeDto
): Module[] =>
	(tree.modules ?? []).map((module, moduleIndex) => {
		const moduleId = module.moduleId ?? `module-${courseId}-${moduleIndex}`

		return {
			id: moduleId,
			courseId,
			title: module.moduleName ?? `Module ${moduleIndex + 1}`,
			order: Number(module.order ?? 0),
			status: 'draft',
			subModules: (module.subModules ?? []).map(
				(subModule, subModuleIndex) => ({
					id:
						subModule.subModuleId ??
						`submodule-${courseId}-${moduleIndex}-${subModuleIndex}`,
					moduleId: subModule.moduleId ?? moduleId,
					title: subModule.subModuleName,
					order: Number(subModule.order ?? 0),
					steps: [],
				})
			),
		}
	})

export const mapCourseToSyllabusTree = (course: Course): SyllabusTreeDto => ({
	courseId: course.id,
	courseName: course.title,
	modules: (course.modules ?? []).map((module) => ({
		moduleId: isUuid(module.id) ? module.id : null,
		courseId: course.id,
		moduleName: module.title,
		order: Number(module.order ?? 0),
		subModules: (module.subModules ?? []).map((subModule) => ({
			subModuleId: isUuid(subModule.id) ? subModule.id : null,
			moduleId: isUuid(subModule.moduleId) ? subModule.moduleId : null,
			subModuleName: subModule.title,
			order: Number(subModule.order ?? 0),
		})),
	})),
})
