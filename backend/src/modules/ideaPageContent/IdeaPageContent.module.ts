import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { IdeaPageContent, IdeaPageContentSchema } from '../../database/IdeaPageContent.schema'
import { IdeaPageContentController } from './IdeaPageContent.controller'
import { IdeaPageContentService } from './IdeaPageContent.service'

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: IdeaPageContent.name,
                schema: IdeaPageContentSchema
            }
        ])
    ],
    controllers: [IdeaPageContentController],
    providers: [IdeaPageContentService],
    exports: [IdeaPageContentService]
})
export class IdeaPageContentModule {}
