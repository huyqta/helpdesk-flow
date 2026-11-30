terraform {
  required_version = ">= 1.6"
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 6.0"
    }
  }
}
variable "project_id" { type = string }
variable "region" { type = string }
provider "google" {
  project = var.project_id
  region  = var.region
}

resource "google_project_service" "required" {
  for_each = toset(["artifactregistry.googleapis.com", "run.googleapis.com", "sqladmin.googleapis.com", "secretmanager.googleapis.com", "iam.googleapis.com"])
  service = each.value
  disable_on_destroy = false
}
resource "google_artifact_registry_repository" "lab" {
  location = var.region
  repository_id = "helpdesk-lab"
  format = "DOCKER"
  depends_on = [google_project_service.required["artifactregistry.googleapis.com"]]
}
resource "google_service_account" "runtime" {
  account_id = "helpdesk-runtime"
  depends_on = [google_project_service.required["iam.googleapis.com"]]
}
resource "google_project_iam_member" "cloudsql" {
  role = "roles/cloudsql.client"
  member = "serviceAccount:${google_service_account.runtime.email}"
}
resource "google_secret_manager_secret" "db_url" {
  secret_id = "helpdesk-database-url"
  replication {
    auto {}
  }
  depends_on = [google_project_service.required["secretmanager.googleapis.com"]]
}
resource "google_secret_manager_secret_iam_member" "runtime" {
  secret_id = google_secret_manager_secret.db_url.id
  role = "roles/secretmanager.secretAccessor"
  member = "serviceAccount:${google_service_account.runtime.email}"
}

resource "google_sql_database_instance" "lab" {
  name = "helpdesk-flow-lab"
  database_version = "POSTGRES_17"
  # Bật bảo vệ xóa mặc định và quyết định lại trong bài dọn tài nguyên.
  deletion_protection = true
  settings {
    tier = "db-f1-micro"
    edition = "ENTERPRISE"
    disk_size = 10
    ip_configuration {
      ipv4_enabled = true
    }
  }
  depends_on = [google_project_service.required["sqladmin.googleapis.com"]]
}
resource "google_sql_database" "helpdesk" {
  name = "helpdesk"
  instance = google_sql_database_instance.lab.name
}
output "connection_name" { value = google_sql_database_instance.lab.connection_name }
output "runtime_account" { value = google_service_account.runtime.email }
