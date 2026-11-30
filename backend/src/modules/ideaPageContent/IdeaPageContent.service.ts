import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { IdeaPageContent, IdeaPageContentDocument, IdeaPageContentLeanDocument } from '../../database/IdeaPageContent.schema'

@Injectable()
export class IdeaPageContentService {
    constructor(
        @InjectModel(IdeaPageContent.name)
        private readonly ideaPageContentModel: Model<IdeaPageContentDocument>
    ) {}

    async getContent(): Promise<IdeaPageContentLeanDocument | null> {
        return await this.ideaPageContentModel.findOne().lean()
    }
}
