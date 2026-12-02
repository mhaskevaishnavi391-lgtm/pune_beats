import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environments';

@Injectable({
    providedIn: 'root',
})
export class Api {
    private apiBaseUrl = environment.apiBaseUrl.replace(/\/+$/, '');
    private http: HttpClient;

    public constructor(@Inject(HttpClient) httpClient: HttpClient) {
        this.http = httpClient;
    }

    // Admin Authentication------------------------
    adminLogin(credentials: { email: string; password: string }) {
        return this.http.post<any>(`${this.apiBaseUrl}/admin/login/`, credentials);
    }

    refreshAdminToken(refresh: string) {
        return this.http.post<any>(`${this.apiBaseUrl}/token/refresh/`, { refresh });
    }

    // Manage Past Events----------------------------
    // get all past events
    getAllPastEvents() {
        return this.http.get<any>(`${this.apiBaseUrl}/past-events/`);
    }

    // get single past event by id
    getSinglePastEvent(eventId: number) {
        return this.http.get<any>(`${this.apiBaseUrl}/past-events/${eventId}/`);
    }

    // Create new past event
    createPastEvent(event: any) {
        return this.http.post<any>(`${this.apiBaseUrl}/past-events/`, event);
    }

    // Update existing past event
    updatePastEvent(eventId: number, event: any) {
        return this.http.patch<any>(`${this.apiBaseUrl}/past-events/${eventId}/`, event);
    }

    // Delete past event
    deletePastEvent(eventId: number) {
        return this.http.delete<any>(`${this.apiBaseUrl}/past-events/${eventId}/`);
    }

    //manage photos------------------
    //get all photos----------------
    getNewPhotos() {
        return this.http.get<any>(`${this.apiBaseUrl}/photos/`);
    }
    //get new post by id
    getNewPhotoById(photoId: number) {
        return this.http.get<any>(`${this.apiBaseUrl}/photos/${photoId}/`);
    }
    //create new post
    createNewPost(post: any) {
        return this.http.post<any>(`${this.apiBaseUrl}/photos/`, post);
    }
    //update existing post
    updateNewPost(photoId: number, post: any) {
        return this.http.patch<any>(`${this.apiBaseUrl}/photos/${photoId}/`, post);
    }
    //delete post
    deleteNewPost(photoId: number) {
        return this.http.delete<any>(`${this.apiBaseUrl}/photos/${photoId}/`);
    }
    //manage video-------------
    getAllVideos() {
        return this.http.get<any>(`${this.apiBaseUrl}/videos/`);
    }
    //get video by id
    getVideoById(videoId: number) {
        return this.http.get<any>(`${this.apiBaseUrl}/videos/${videoId}/`);
    }
    //create new video
    createNewVideo(video: any) {
        return this.http.post<any>(`${this.apiBaseUrl}/videos/`, video);
    }
    //update existing video
    updateVideo(videoId: number, video: any) {
        return this.http.patch<any>(`${this.apiBaseUrl}/videos/${videoId}/`, video);
    }
    //delete video
    deleteVideo(videoId: number) {
        return this.http.delete<any>(`${this.apiBaseUrl}/videos/${videoId}/`);
    }
    //manage feedback
    //get all feedback
    getAllFeedback() {
        return this.http.get<any>(`${this.apiBaseUrl}/testimonials/`);
    }
    //get feedback by id
    getFeedbackById(feedbackId: number) {
        return this.http.get<any>(`${this.apiBaseUrl}/testimonials/${feedbackId}/`);
    }
    //create new feedback
    createNewFeedback(feedback: any) {
        return this.http.post<any>(`${this.apiBaseUrl}/testimonials/`, feedback);
    }
    //update existing feedback
    updateFeedback(feedbackId: number, feedback: any) {
        return this.http.put<any>(`${this.apiBaseUrl}/testimonials/${feedbackId}/`, feedback);
    }
    //delete feedback
    deleteFeedback(feedbackId: number) {
        return this.http.delete<any>(`${this.apiBaseUrl}/testimonials/${feedbackId}/`);
    }

}
