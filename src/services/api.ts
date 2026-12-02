import axios from 'axios';
import { 
  CamperListResponseDto, 
  CamperDetailsEntity, 
  FiltersResponseDto, 
  BookingRequestDto, 
  BookingReuestResponseDto 
} from '@/types/camper';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

export interface GetCampersParams {
  page?: number;
  perPage?: number;
  location?: string;
  form?: string;
  engine?: string;
  transmission?: string;
}

export const getCampers = async (params: GetCampersParams = {}): Promise<CamperListResponseDto> => {
  const response = await api.get<CamperListResponseDto>('/campers', { params });
  return response.data;
};

export const getFilters = async (): Promise<FiltersResponseDto> => {
  const response = await api.get<FiltersResponseDto>('/campers/filters');
  return response.data;
};

export const getCamperById = async (camperId: string): Promise<CamperDetailsEntity> => {
  const response = await api.get<CamperDetailsEntity>(`/campers/${camperId}`);
  return response.data;
};

export const getCamperReviews = async (camperId: string) => {
  const response = await api.get(`/campers/${camperId}/reviews`);
  console.log("API RAW REVIEWS RESPONSE:", response.data);
  return response.data;
};

export const createBookingRequest = async (
  camperId: string, 
  data: BookingRequestDto
): Promise<BookingReuestResponseDto> => {
  const response = await api.post<BookingReuestResponseDto>(
    `/campers/${camperId}/booking-requests`, 
    data
  );
  return response.data;
};