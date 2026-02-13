import { CommonModule } from '@angular/common';
// import { HttpClient } from '@angular/common/http';
import { Component, Inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import CBEsTopic from '../../models/cbes_topic.model';
import { CBEsTopicService } from '../../domain/cbes_topic.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  constructor(
    @Inject(ActivatedRoute) private route: ActivatedRoute,
    @Inject(Router) private router: Router,
    private cbesTopicService: CBEsTopicService
  ) {}

  id:string|null = null

  allTopics:CBEsTopic[] = []
  // allTopics:CBEsTopic[] = [
  //   { id: 1, topic_th: "การวางแผนเชิงยุทธศาสตร์", topic_en: "Strategic Planning", acronym: 'SP'},
  //   { id: 2, topic_th: "การกํากับดูแลที่ดีและการนําองค์กร", topic_en: "Corporate Governance & Leadership", acronym: 'CG & Leadership'},
  //   { id: 3, topic_th: "การพัฒนาเทคโนโลยีดิจิทัล", topic_en: "Digital Technology", acronym: 'DT'}
  // ]


  onCreateTopic (){
    // create the field on Topic Table
    // POST
    console.log("ADD TOPIC")

    // test
    // this.allTopics.push(new CBEsTopic())

    // redirect to create page
    this.router.navigate(['home/create'])
  }

  onEditTopic (id:number){
    // redirect to edit page
    this.router.navigate(['home/edit/'+id])
  }

  onRemoveTopic (id:number){
    // remove the field on Topic Table
    // DELETE
    console.log("REMOVE TOPIC")
    this.cbesTopicService.delete(id).subscribe(
      (result: { data: any; }) => {
        console.log(result.data)
        this.router.navigate(['home'])
        this.ngOnInit()
      }, (error: any) => {
          console.log(error)
      }
    )

    // test
    // const remove_index = this.allTopics.findIndex(i => i.id == id)
    // console.log(remove_index)
    // this.allTopics.splice(remove_index, 1)
  }
  ngOnInit () {

    // get all topics from DB (not delete)
    this.cbesTopicService.getAll().subscribe(
      (result: { data: CBEsTopic[]; }) => {
        console.log(result)
        this.allTopics = result.data
      }, (error: any) => {
        console.log(error)
      }
    )
    this.id = this.route.snapshot.paramMap.get('id')
    
  }
}
