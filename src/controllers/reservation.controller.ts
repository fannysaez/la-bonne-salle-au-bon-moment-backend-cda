import type { Request, Response } from 'express';
import { ReservationService } from '../services/reservation.service.ts';
import type { CreateReservationDto, UpdateReservationDto } from '../dto/reservation.dto.ts';

export const getAll = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const result = await ReservationService.getAll(page, limit);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const getById = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const reservation = await ReservationService.getById(req.params.id);
    if (!reservation) return res.status(404).json({ message: 'Réservation non trouvée' });
    res.json(reservation);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const create = async (req: Request, res: Response) => {
  try {
    const body = req.body as CreateReservationDto;
    const reservation = await ReservationService.create(body);
    res.status(201).json(reservation);
  } catch (error: any) {
    res.status(409).json({ message: error.message });
  }
};

export const update = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const body = req.body as UpdateReservationDto;
    const reservation = await ReservationService.update(req.params.id, body);
    if (!reservation) return res.status(404).json({ message: 'Réservation non trouvée' });
    res.json(reservation);
  } catch (error: any) {
    res.status(409).json({ message: error.message });
  }
};

export const patch = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const reservation = await ReservationService.patch(req.params.id, req.body as UpdateReservationDto);
    if (!reservation) return res.status(404).json({ message: 'Réservation non trouvée' });
    res.json(reservation);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const remove = async (req: Request<{ id: string }>, res: Response) => {
  try {
    await ReservationService.remove(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};