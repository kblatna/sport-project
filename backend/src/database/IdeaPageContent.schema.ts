import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { SchemaTypes, type HydratedDocument } from 'mongoose'

@Schema({
    minimize: false
})
export class IdeaPageContent {
    @Prop({
        type: SchemaTypes.String,
        required: true
    })
    pageTitle: string

    @Prop({
        type: [SchemaTypes.String],
        required: true
    })
    paragraphs: string[]

    @Prop({
        type: SchemaTypes.Date,
        default: () => new Date()
    })
    createdAt: Date

    @Prop({
        type: SchemaTypes.Date,
        default: () => new Date()
    })
    updatedAt: Date
}

export const IdeaPageContentSchema = SchemaFactory.createForClass(IdeaPageContent)

export type IdeaPageContentDocument = HydratedDocument<IdeaPageContent>
export type IdeaPageContentLeanDocument = LeanDocument<IdeaPageContentDocument>
