export interface SeatType {
	type: string
	price: string
}

export abstract class SeatPort {
	public abstract listSeatTypes(
		hallId: string,
		screeningId: string
	): Promise<SeatType[]>
}
