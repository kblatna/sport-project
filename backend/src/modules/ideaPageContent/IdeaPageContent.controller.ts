import { Controller, Get, NotFoundException } from '@nestjs/common'
import { IdeaPageContentService } from './IdeaPageContent.service'
import { IdeaPageContentLeanDocument } from '../../database/IdeaPageContent.schema'

@Controller('idea-page-content')
export class IdeaPageContentController {
    constructor(private readonly ideaPageContentService: IdeaPageContentService) {}

    @Get()
    async getContent(): Promise<IdeaPageContentLeanDocument> {
        const content = await this.ideaPageContentService.getContent()
        if (!content) {
            throw new NotFoundException('Idea page content not found')
        }
        return content
    }
}
