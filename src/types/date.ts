export interface ItineraryItem {
  time: string;
  activity: string;
}

export interface DateData {
  title: string;
  date: string; // Format: YYYY-MM-DD
  time: string; // Format: HH:MM
  locationName: string;
  mapUrl: string;
  dressCode: string;
  message: string;
  itinerary: ItineraryItem[];
  waNumber: string; // WhatsApp number for RSVP redirect
}
