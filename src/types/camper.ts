export interface CamperImageEntity {
  id: string;
  camperId: string;
  thumb: string;
  original: string;
  order: number;
}

export interface ReviewEntity {
  id: string;
  camperId: string;
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
  createdAt: string;
}

export interface CamperListItemDto {
  id: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  description: string;
  form: string;
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
  transmission: string;
  engine: string;
  amenities: string[];
  coverImage: string;
  totalReviews: number;
}

export interface CamperListResponseDto {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  campers: CamperListItemDto[];
}

export interface FiltersResponseDto {
  forms: string[];
  transmissions: string[];
  engines: string[];
}

export interface CamperDetailsEntity extends CamperListItemDto {
  gallery: CamperImageEntity[];
  reviews: ReviewEntity[];
  createdAt: string;
  updatedAt: string;
}

export interface BookingRequestDto {
  name: string;
  email: string;
  bookingDate: string;
  comment?: string;
}

export interface BookingReuestResponseDto {
  message: string;
}