import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Ubicacion extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  last_name: string;

  @Prop({ required: true })
  description: string;

  @Prop()
  photo_url: string;

  @Prop({ default: 0 })
  rating: number;

  @Prop({
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true }, // [lng, lat]
  })
  location: {
    type: string;
    coordinates: number[];
  };

  @Prop({ default: true })
  activo: boolean;
}

export const UbicacionSchema = SchemaFactory.createForClass(Ubicacion);
UbicacionSchema.index({ location: '2dsphere' });
