import { Component, signal, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import {
  HlmAccordion,
  HlmAccordionItem,
  HlmAccordionTrigger,
  HlmAccordionIcon,
  HlmAccordionContent,
} from '@spartan-ng/helm/accordion';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { AlertComponent } from 'my-lib';
import { FirebaseService } from '../services/firebase.service';
import { collection, addDoc, getDocs, query, orderBy } from 'firebase/firestore';
import { AuthService } from '../@core/auth.service';
import { HlmToggle } from '@spartan-ng/helm/toggle';
import { BrnToggle } from '@spartan-ng/brain/toggle';
import { ThemeService } from '../@core/theme.service';

@Component({
  selector: 'app-dashboard',
  imports: [
    AlertComponent,
    HlmAccordion,
    HlmAccordionItem,
    HlmAccordionTrigger,
    HlmAccordionIcon,
    HlmAccordionContent,
    NgIcon,
    HlmIcon,
    BrnToggle,
    HlmToggle,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  protected readonly title = signal('vite-project');
  protected posts = signal<any[]>([]);
  protected isLoading = signal(false);

  private authService = inject(AuthService);
  private firebaseService = inject(FirebaseService);
  private router = inject(Router);
  private themeService = inject(ThemeService);

  ngOnInit(): void {
    this.loadPosts();
  }

  async signOut(): Promise<void> {
    this.authService.clearUser();
    this.router.navigate(['/auth']);
  }

  async loadPosts(): Promise<void> {
    try {
      this.isLoading.set(true);
      const postsRef = collection(this.firebaseService.getFirestore(), 'posts');
      const q = query(postsRef, orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);

      const posts = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      this.posts.set(posts);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  async addPost(title: string, content: string): Promise<void> {
    try {
      const postsRef = collection(this.firebaseService.getFirestore(), 'posts');
      await addDoc(postsRef, {
        title,
        content,
        createdAt: new Date(),
        author: 'Current User', // You would get this from auth
      });

      // Reload posts after adding
      await this.loadPosts();
    } catch (error) {
      console.error('Error adding post:', error);
    }
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
