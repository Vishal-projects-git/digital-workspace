output "sns_topic_arn"   { value = aws_sns_topic.task_events.arn }
output "sqs_queue_url"   { value = aws_sqs_queue.notifications.url }
output "ecs_cluster"     { value = aws_ecs_cluster.main.name }
output "vpc_id"          { value = aws_vpc.main.id }
