import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Fault, getFaultPenalty, getFaultText } from '@common/index';
import { NgIconComponent, provideIcons, provideNgIconsConfig } from '@ng-icons/core';
import {
  heroChevronDoubleRight,
  heroPauseCircle,
  heroPlayCircle,
  heroPlusCircle,
  heroStopCircle,
} from '@ng-icons/heroicons/outline';
import { heroPauseSolid, heroPlaySolid, heroPlusSolid, heroStopSolid } from '@ng-icons/heroicons/solid';
import { ObjectId } from 'bson';
import { initFlowbite } from 'flowbite';
import { DR_GroupHistory } from '../../dtos/group.dto';
import { GroupService } from '../../services/group.service';
import { NavigationService } from '../../services/navigation.service';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'main-page-run',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NgIconComponent, RouterLink, RouterLinkActive],
  providers: [
    provideIcons({
      heroPlayCircle,
      heroPauseCircle,
      heroPlusCircle,
      heroStopCircle,
      heroPlaySolid,
      heroPauseSolid,
      heroPlusSolid,
      heroStopSolid,
      heroChevronDoubleRight,
    }),
    provideNgIconsConfig({
      size: '1.4em',
    }),
  ],
  templateUrl: './run.component.html',
})
export default class RunPage implements OnInit {
  private _navService = inject(NavigationService);
  private _storageService = inject(StorageService);
  private _groupService = inject(GroupService);

  private _audio: HTMLAudioElement = new Audio();
  public isPlaying: boolean = false;

  public counter: number = 0;
  public timerRef: any;
  public running: boolean = false;
  public isInRun: boolean = false;

  public countList: number[] = [];
  public faultsList: number[] = [];

  public startDate: Date = new Date();

  public faults = Object.values(Fault);

  public isCheckedPlayCmd: boolean = false;

  public buttonPlayDisabled: boolean = false;
  public buttonStopDisabled: boolean = true;
  public buttonAddDisabled: boolean = true;

  public activeGroupId: ObjectId | null = null;

  public dropdownOpen: boolean = false;

  async ngOnInit() {
    initFlowbite();
    this._navService.setTopNavTitle('Stoppuhr');
    const activeGroup = await this._storageService.getActiveGroup();
    this.activeGroupId = activeGroup ? new ObjectId(await this._storageService.getActiveGroup()) : null;
  }

  togglePlayCmd() {
    this.isCheckedPlayCmd = !this.isCheckedPlayCmd;
  }

  async playAttackCommand() {
    this._audio.src = '../../../assets/sounds/angriffsbefehl.wav';
    this.isPlaying = true;

    await this._audio.play();
    await new Promise((resolve) => {
      this._audio.onended = resolve;
    });

    this.isPlaying = false;
  }

  async stopAttackCommand() {
    this._audio.load();
    this.isPlaying = false;
  }

  async startTimer() {
    if (!this.isInRun) this.startDate = new Date();
    if (this.isCheckedPlayCmd && !this.isInRun) await this.playAttackCommand();

    this.buttonPlayDisabled = false;
    this.buttonStopDisabled = false;
    this.buttonAddDisabled = false;

    this.isInRun = true;
    this.running = !this.running;

    if (this.running) {
      this.buttonStopDisabled = true;
      const startTime = Date.now() - (this.counter || 0);

      this.timerRef = setInterval(() => {
        this.counter = Date.now() - startTime;
      });
    } else {
      clearInterval(this.timerRef);
    }
  }

  getCounterSeconds(counter: number) {
    return (counter - this.getCounterMilliseconds(counter)) / 1000;
  }

  getCounterMilliseconds(counter: number) {
    return counter % 1000;
  }

  async clearTimer() {
    await this.saveResult();

    this.running = false;
    this.counter = 0;
    clearInterval(this.timerRef);

    this.countList = [];
    this.faultsList = [];

    this.buttonPlayDisabled = false;
    this.buttonStopDisabled = true;
    this.buttonAddDisabled = true;
  }

  async saveResult() {
    const historyEntry: DR_GroupHistory = {
      date: this.startDate,
      score: this.counter,
      breakpoints: this.countList,
      faults: this.faultsList,
    };

    if (this.activeGroupId) {
      await this._groupService.postGroupHistory(this.activeGroupId, {
        date: this.startDate.toISOString(),
        score: this.counter,
        breakpoints: this.countList,
        faults: this.faultsList,
      });
    } else {
      const results = (await this._storageService.getHistory()) as DR_GroupHistory[];
      const store = results ? results : [];
      store.push(historyEntry);
      await this._storageService.setHistory(store);
    }

    this.isInRun = false;
    this.running = false;
  }

  addTime() {
    this.countList.push(this.counter);
  }

  addFault(index: number) {
    this.faultsList.push(index + 1);
  }

  getFaultPenalty(num: number) {
    return getFaultPenalty(num);
  }

  getFaultText(num: number) {
    return getFaultText(num);
  }

  getCurrentTime() {
    if (this.isInRun) return this.startDate;
    else return new Date();
  }
}
