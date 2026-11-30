import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { type PaginateModel, type PaginateOptions, type PaginateResult } from 'mongoose'
import { Result, ResultDocument } from '../../database/Result.schema'
import { escapeRegExp } from '../../global/BuildFilterQuery'
import { ListResultsQueryDto } from './dto/ListResultsQuery.dto'

const SORTABLE_FIELDS = new Set([
    'rank',
    'startNumber',
    'dateOfBirth',
    'name',
    'totalTime',
    'category',
    'year'
])

@Injectable()
export class ResultService {
    constructor(
        @InjectModel(Result.name)
        private readonly ResultModel: PaginateModel<ResultDocument>
    ) {}

    private buildStringFilter(field: string, value: string): Record<string, unknown> {
        return { [field]: { $regex: escapeRegExp(value), $options: 'i' } }
    }

    private buildNumberRegexFilter(field: string, value: string): Record<string, unknown> {
        return {
            $expr: {
                $regexMatch: {
                    input: { $toString: `$${field}` },
                    regex: escapeRegExp(value),
                    options: 'i'
                }
            }
        }
    }

    private mergeExprFilters(...exprFilters: Record<string, unknown>[]): Record<string, unknown> {
        const validFilters = exprFilters.filter(f => Object.keys(f).length > 0)
        if (validFilters.length === 0) return {}

        if (validFilters.length === 1) return validFilters[0]

        return {
            $expr: {
                $and: validFilters.map(f => f.$expr || f)
            }
        }
    }

    private sortOptions(query: ListResultsQueryDto): PaginateOptions['sort'] {
        if (query.sortBy && query.sortOrder && SORTABLE_FIELDS.has(query.sortBy)) {
            return { [query.sortBy]: query.sortOrder === 'asc' ? 1 : -1 }
        }

        return { year: -1, rank: 1 }
    }

    async getResults(
        pagingQuery: ListResultsQueryDto
    ): Promise<PaginateResult<ResultDocument>> {
        const filterQuery: Record<string, unknown> = {}

        if (pagingQuery.name) {
            Object.assign(filterQuery, this.buildStringFilter('name', pagingQuery.name))
        }
        if (pagingQuery.totalTime) {
            Object.assign(filterQuery, this.buildStringFilter('totalTime', pagingQuery.totalTime))
        }
        if (pagingQuery.category) {
            Object.assign(filterQuery, this.buildStringFilter('category', pagingQuery.category))
        }

        const numberFilters: Record<string, unknown>[] = []

        if (pagingQuery.rank) {
            numberFilters.push(this.buildNumberRegexFilter('rank', pagingQuery.rank))
        }
        if (pagingQuery.startNumber) {
            numberFilters.push(this.buildNumberRegexFilter('startNumber', pagingQuery.startNumber))
        }
        if (pagingQuery.dateOfBirth) {
            numberFilters.push(this.buildNumberRegexFilter('dateOfBirth', pagingQuery.dateOfBirth))
        }
        if (pagingQuery.year) {
            numberFilters.push(this.buildNumberRegexFilter('year', pagingQuery.year))
        }

        if (numberFilters.length > 0) {
            const mergedNumberFilter = this.mergeExprFilters(...numberFilters)
            Object.assign(filterQuery, mergedNumberFilter)
        }

        const options = pagingQuery.toPaginateOptions()
        options.sort = this.sortOptions(pagingQuery)

        return await this.ResultModel.paginate(filterQuery, options)
    }
}
