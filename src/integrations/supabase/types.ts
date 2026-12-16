export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      _probe_t: {
        Row: {
          id: number | null
        }
        ComputedFields: never
        Insert: {
          id?: number | null
        }
        Update: {
          id?: number | null
        }
        Relationships: []
      }
      _scan2: {
        Row: {
          cnt: number | null
          tbl: string | null
        }
        ComputedFields: never
        Insert: {
          cnt?: number | null
          tbl?: string | null
        }
        Update: {
          cnt?: number | null
          tbl?: string | null
        }
        Relationships: []
      }
      _t_probe: {
        Row: {
          x: number | null
        }
        ComputedFields: never
        Insert: {
          x?: number | null
        }
        Update: {
          x?: number | null
        }
        Relationships: []
      }
      _t1: {
        Row: {
          x: number | null
        }
        ComputedFields: never
        Insert: {
          x?: number | null
        }
        Update: {
          x?: number | null
        }
        Relationships: []
      }
      acknowledgment_approvers: {
        Row: {
          created_at: string
          document_id: string
          id: string
          review_notes: string | null
          reviewed_at: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_id: string
          id?: string
          review_notes?: string | null
          reviewed_at?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          document_id?: string
          id?: string
          review_notes?: string | null
          reviewed_at?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "acknowledgment_approvers_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "acknowledgment_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      acknowledgment_documents: {
        Row: {
          approval_status: string | null
          approved_at: string | null
          approved_by: string | null
          content: string
          content_ar: string | null
          created_at: string | null
          created_by: string
          id: string
          is_active: boolean | null
          requires_signature: boolean | null
          title: string
          title_ar: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          approval_status?: string | null
          approved_at?: string | null
          approved_by?: string | null
          content: string
          content_ar?: string | null
          created_at?: string | null
          created_by: string
          id?: string
          is_active?: boolean | null
          requires_signature?: boolean | null
          title: string
          title_ar?: string | null
          updated_at?: string | null
        }
        Update: {
          approval_status?: string | null
          approved_at?: string | null
          approved_by?: string | null
          content?: string
          content_ar?: string | null
          created_at?: string | null
          created_by?: string
          id?: string
          is_active?: boolean | null
          requires_signature?: boolean | null
          title?: string
          title_ar?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      acknowledgment_recipients: {
        Row: {
          created_at: string | null
          document_id: string
          id: string
          job_position_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          document_id: string
          id?: string
          job_position_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          document_id?: string
          id?: string
          job_position_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "acknowledgment_recipients_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "acknowledgment_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acknowledgment_recipients_job_position_id_fkey"
            columns: ["job_position_id"]
            isOneToOne: false
            referencedRelation: "job_positions"
            referencedColumns: ["id"]
          },
        ]
      }
      acknowledgment_signatures: {
        Row: {
          document_id: string
          id: string
          ip_address: string | null
          signed_at: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          document_id: string
          id?: string
          ip_address?: string | null
          signed_at?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          document_id?: string
          id?: string
          ip_address?: string | null
          signed_at?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "acknowledgment_signatures_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "acknowledgment_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      advance_payment_workflow_assignments: {
        Row: {
          created_at: string
          id: string
          phase: string
          updated_at: string
          user_id: string
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          phase: string
          updated_at?: string
          user_id: string
          user_name?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          phase?: string
          updated_at?: string
          user_id?: string
          user_name?: string | null
        }
        Relationships: []
      }
      aggregated_order_mapping: {
        Row: {
          aggregated_order_number: string
          aggregation_date: string
          batch_number: string | null
          brand_name: string | null
          created_at: string
          id: string
          original_order_number: string
          payment_brand: string | null
          payment_method: string | null
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          aggregated_order_number: string
          aggregation_date: string
          batch_number?: string | null
          brand_name?: string | null
          created_at?: string
          id?: string
          original_order_number: string
          payment_brand?: string | null
          payment_method?: string | null
          user_name?: string | null
        }
        Update: {
          aggregated_order_number?: string
          aggregation_date?: string
          batch_number?: string | null
          brand_name?: string | null
          created_at?: string
          id?: string
          original_order_number?: string
          payment_brand?: string | null
          payment_method?: string | null
          user_name?: string | null
        }
        Relationships: []
      }
      api_consumption_logs: {
        Row: {
          api_key_description: string | null
          api_key_id: string | null
          created_at: string | null
          endpoint: string
          execution_time_ms: number | null
          id: string
          last_retry_at: string | null
          last_retry_by: string | null
          method: string
          request_body: Json | null
          response_message: string | null
          response_status: number | null
          retry_started_at: string | null
          source_ip: string | null
          success: boolean | null
        }
        ComputedFields: never
        Insert: {
          api_key_description?: string | null
          api_key_id?: string | null
          created_at?: string | null
          endpoint: string
          execution_time_ms?: number | null
          id?: string
          last_retry_at?: string | null
          last_retry_by?: string | null
          method?: string
          request_body?: Json | null
          response_message?: string | null
          response_status?: number | null
          retry_started_at?: string | null
          source_ip?: string | null
          success?: boolean | null
        }
        Update: {
          api_key_description?: string | null
          api_key_id?: string | null
          created_at?: string | null
          endpoint?: string
          execution_time_ms?: number | null
          id?: string
          last_retry_at?: string | null
          last_retry_by?: string | null
          method?: string
          request_body?: Json | null
          response_message?: string | null
          response_status?: number | null
          retry_started_at?: string | null
          source_ip?: string | null
          success?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "api_consumption_logs_api_key_id_fkey"
            columns: ["api_key_id"]
            isOneToOne: false
            referencedRelation: "api_keys"
            referencedColumns: ["id"]
          },
        ]
      }
      api_field_configs: {
        Row: {
          api_endpoint: string
          created_at: string | null
          field_name: string
          field_note: string | null
          field_order: number
          field_type: string
          id: string
          is_required: boolean
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          api_endpoint: string
          created_at?: string | null
          field_name: string
          field_note?: string | null
          field_order?: number
          field_type: string
          id?: string
          is_required?: boolean
          updated_at?: string | null
        }
        Update: {
          api_endpoint?: string
          created_at?: string | null
          field_name?: string
          field_note?: string | null
          field_order?: number
          field_type?: string
          id?: string
          is_required?: boolean
          updated_at?: string | null
        }
        Relationships: []
      }
      api_integration_settings: {
        Row: {
          id: string
          is_enabled: boolean | null
          schedule_interval_minutes: number | null
          setting_key: string
          setting_value: string
          start_date: string | null
          trigger_mode: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          is_enabled?: boolean | null
          schedule_interval_minutes?: number | null
          setting_key: string
          setting_value: string
          start_date?: string | null
          trigger_mode?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: string
          is_enabled?: boolean | null
          schedule_interval_minutes?: number | null
          setting_key?: string
          setting_value?: string
          start_date?: string | null
          trigger_mode?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      api_keys: {
        Row: {
          allow_bank_treasury: boolean
          allow_brand: boolean
          allow_crm: boolean
          allow_customer: boolean
          allow_payment: boolean
          allow_product: boolean
          allow_purple_transaction: boolean
          allow_sales_header: boolean
          allow_sales_line: boolean
          allow_salla_transaction: boolean | null
          allow_supplier: boolean
          allow_supplier_product: boolean
          allow_zk_attendance: boolean | null
          api_key: string
          created_at: string
          created_by: string | null
          description: string
          id: string
          is_active: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allow_bank_treasury?: boolean
          allow_brand?: boolean
          allow_crm?: boolean
          allow_customer?: boolean
          allow_payment?: boolean
          allow_product?: boolean
          allow_purple_transaction?: boolean
          allow_sales_header?: boolean
          allow_sales_line?: boolean
          allow_salla_transaction?: boolean | null
          allow_supplier?: boolean
          allow_supplier_product?: boolean
          allow_zk_attendance?: boolean | null
          api_key: string
          created_at?: string
          created_by?: string | null
          description: string
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Update: {
          allow_bank_treasury?: boolean
          allow_brand?: boolean
          allow_crm?: boolean
          allow_customer?: boolean
          allow_payment?: boolean
          allow_product?: boolean
          allow_purple_transaction?: boolean
          allow_sales_header?: boolean
          allow_sales_line?: boolean
          allow_salla_transaction?: boolean | null
          allow_supplier?: boolean
          allow_supplier_product?: boolean
          allow_zk_attendance?: boolean | null
          api_key?: string
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      api_transaction_mapping: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          source_field: string
          source_table: string
          target_field: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          source_field?: string
          source_table?: string
          target_field: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          source_field?: string
          source_table?: string
          target_field?: string
          updated_at?: string
        }
        Relationships: []
      }
      arx_probe_31366: {
        Row: {
          x: number | null
        }
        ComputedFields: never
        Insert: {
          x?: number | null
        }
        Update: {
          x?: number | null
        }
        Relationships: []
      }
      arx_sqlout_31366a: {
        Row: {
          line: Json | null
        }
        ComputedFields: never
        Insert: {
          line?: Json | null
        }
        Update: {
          line?: Json | null
        }
        Relationships: []
      }
      arx_sqlout_32703: {
        Row: {
          data: Json | null
          tag: string | null
          ts: string | null
        }
        ComputedFields: never
        Insert: {
          data?: Json | null
          tag?: string | null
          ts?: string | null
        }
        Update: {
          data?: Json | null
          tag?: string | null
          ts?: string | null
        }
        Relationships: []
      }
      attendance_types: {
        Row: {
          allow_early_exit_minutes: number | null
          allow_late_minutes: number | null
          created_at: string
          description: string | null
          fixed_end_date: string | null
          fixed_end_time: string | null
          fixed_start_date: string | null
          fixed_start_time: string | null
          flexible_minutes: number
          id: string
          is_active: boolean
          is_shift_based: boolean
          late_recovery_percent: number
          seasonal_end_date: string | null
          seasonal_end_time: string | null
          seasonal_is_recurring: boolean
          seasonal_start_date: string | null
          seasonal_start_time: string | null
          type_code: string
          type_name: string
          type_name_ar: string | null
          updated_at: string
          weekend_days: number[] | null
        }
        ComputedFields: never
        Insert: {
          allow_early_exit_minutes?: number | null
          allow_late_minutes?: number | null
          created_at?: string
          description?: string | null
          fixed_end_date?: string | null
          fixed_end_time?: string | null
          fixed_start_date?: string | null
          fixed_start_time?: string | null
          flexible_minutes?: number
          id?: string
          is_active?: boolean
          is_shift_based?: boolean
          late_recovery_percent?: number
          seasonal_end_date?: string | null
          seasonal_end_time?: string | null
          seasonal_is_recurring?: boolean
          seasonal_start_date?: string | null
          seasonal_start_time?: string | null
          type_code: string
          type_name: string
          type_name_ar?: string | null
          updated_at?: string
          weekend_days?: number[] | null
        }
        Update: {
          allow_early_exit_minutes?: number | null
          allow_late_minutes?: number | null
          created_at?: string
          description?: string | null
          fixed_end_date?: string | null
          fixed_end_time?: string | null
          fixed_start_date?: string | null
          fixed_start_time?: string | null
          flexible_minutes?: number
          id?: string
          is_active?: boolean
          is_shift_based?: boolean
          late_recovery_percent?: number
          seasonal_end_date?: string | null
          seasonal_end_time?: string | null
          seasonal_is_recurring?: boolean
          seasonal_start_date?: string | null
          seasonal_start_time?: string | null
          type_code?: string
          type_name?: string
          type_name_ar?: string | null
          updated_at?: string
          weekend_days?: number[] | null
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          id: string
          ip_address: string | null
          new_data: Json | null
          old_data: Json | null
          record_id: string | null
          table_name: string
          user_agent: string | null
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          ip_address?: string | null
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          table_name: string
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          table_name?: string
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      background_sync_jobs: {
        Row: {
          completed_at: string | null
          created_at: string
          current_order_number: string | null
          email_sent: boolean | null
          error_message: string | null
          failed_orders: number | null
          force_kill: boolean | null
          from_date: string
          id: string
          processed_orders: number | null
          skipped_orders: number | null
          started_at: string | null
          status: string
          successful_orders: number | null
          sync_run_id: string | null
          sync_type: string | null
          to_date: string
          total_orders: number | null
          updated_at: string
          user_email: string
          user_id: string
          user_name: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          current_order_number?: string | null
          email_sent?: boolean | null
          error_message?: string | null
          failed_orders?: number | null
          force_kill?: boolean | null
          from_date: string
          id?: string
          processed_orders?: number | null
          skipped_orders?: number | null
          started_at?: string | null
          status?: string
          successful_orders?: number | null
          sync_run_id?: string | null
          sync_type?: string | null
          to_date: string
          total_orders?: number | null
          updated_at?: string
          user_email: string
          user_id: string
          user_name: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          current_order_number?: string | null
          email_sent?: boolean | null
          error_message?: string | null
          failed_orders?: number | null
          force_kill?: boolean | null
          from_date?: string
          id?: string
          processed_orders?: number | null
          skipped_orders?: number | null
          started_at?: string | null
          status?: string
          successful_orders?: number | null
          sync_run_id?: string | null
          sync_type?: string | null
          to_date?: string
          total_orders?: number | null
          updated_at?: string
          user_email?: string
          user_id?: string
          user_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "background_sync_jobs_sync_run_id_fkey"
            columns: ["sync_run_id"]
            isOneToOne: false
            referencedRelation: "odoo_sync_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      backup_schedule: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_enabled: boolean
          last_run_at: string | null
          next_run_at: string | null
          retention_days: number
          schedule_time: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_enabled?: boolean
          last_run_at?: string | null
          next_run_at?: string | null
          retention_days?: number
          schedule_time?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_enabled?: boolean
          last_run_at?: string | null
          next_run_at?: string | null
          retention_days?: number
          schedule_time?: string
          updated_at?: string
        }
        Relationships: []
      }
      bank_entries: {
        Row: {
          amount: number
          approved_at: string | null
          approved_by: string | null
          balance_after: number | null
          bank_charges: number | null
          bank_id: string
          check_number: string | null
          converted_amount: number | null
          created_at: string | null
          created_by: string
          description: string | null
          entry_date: string | null
          entry_number: string
          entry_type: string
          exchange_rate: number | null
          expense_request_id: string | null
          from_currency_id: string | null
          id: string
          other_charges: number | null
          posted_at: string | null
          posted_by: string | null
          reference_id: string | null
          reference_type: string | null
          status: string | null
          to_bank_id: string | null
          to_currency_id: string | null
          to_treasury_id: string | null
          transfer_type: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          approved_at?: string | null
          approved_by?: string | null
          balance_after?: number | null
          bank_charges?: number | null
          bank_id: string
          check_number?: string | null
          converted_amount?: number | null
          created_at?: string | null
          created_by: string
          description?: string | null
          entry_date?: string | null
          entry_number: string
          entry_type: string
          exchange_rate?: number | null
          expense_request_id?: string | null
          from_currency_id?: string | null
          id?: string
          other_charges?: number | null
          posted_at?: string | null
          posted_by?: string | null
          reference_id?: string | null
          reference_type?: string | null
          status?: string | null
          to_bank_id?: string | null
          to_currency_id?: string | null
          to_treasury_id?: string | null
          transfer_type?: string | null
          updated_at?: string | null
        }
        Update: {
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          balance_after?: number | null
          bank_charges?: number | null
          bank_id?: string
          check_number?: string | null
          converted_amount?: number | null
          created_at?: string | null
          created_by?: string
          description?: string | null
          entry_date?: string | null
          entry_number?: string
          entry_type?: string
          exchange_rate?: number | null
          expense_request_id?: string | null
          from_currency_id?: string | null
          id?: string
          other_charges?: number | null
          posted_at?: string | null
          posted_by?: string | null
          reference_id?: string | null
          reference_type?: string | null
          status?: string | null
          to_bank_id?: string | null
          to_currency_id?: string | null
          to_treasury_id?: string | null
          transfer_type?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bank_entries_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bank_entries_expense_request_id_fkey"
            columns: ["expense_request_id"]
            isOneToOne: false
            referencedRelation: "expense_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bank_entries_from_currency_id_fkey"
            columns: ["from_currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bank_entries_to_bank_id_fkey"
            columns: ["to_bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bank_entries_to_currency_id_fkey"
            columns: ["to_currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bank_entries_to_treasury_id_fkey"
            columns: ["to_treasury_id"]
            isOneToOne: false
            referencedRelation: "treasuries"
            referencedColumns: ["id"]
          },
        ]
      }
      bank_ledger: {
        Row: {
          balance_after: number | null
          bank_id: string
          clearinginstitutename: string | null
          created_at: string
          created_by: string | null
          currency_id: string | null
          customercountry: string | null
          description: string | null
          entry_date: string
          entry_date_int: number | null
          exchange_rate: number | null
          id: string
          in_amount: number | null
          out_amount: number | null
          paymentrefrence: string | null
          reference_id: string | null
          reference_number: string | null
          reference_type: string
          result: string | null
          riskfrauddescription: string | null
          transaction_receipt: string | null
          transactionid: string | null
        }
        ComputedFields: never
        Insert: {
          balance_after?: number | null
          bank_id: string
          clearinginstitutename?: string | null
          created_at?: string
          created_by?: string | null
          currency_id?: string | null
          customercountry?: string | null
          description?: string | null
          entry_date?: string
          entry_date_int?: number | null
          exchange_rate?: number | null
          id?: string
          in_amount?: number | null
          out_amount?: number | null
          paymentrefrence?: string | null
          reference_id?: string | null
          reference_number?: string | null
          reference_type: string
          result?: string | null
          riskfrauddescription?: string | null
          transaction_receipt?: string | null
          transactionid?: string | null
        }
        Update: {
          balance_after?: number | null
          bank_id?: string
          clearinginstitutename?: string | null
          created_at?: string
          created_by?: string | null
          currency_id?: string | null
          customercountry?: string | null
          description?: string | null
          entry_date?: string
          entry_date_int?: number | null
          exchange_rate?: number | null
          id?: string
          in_amount?: number | null
          out_amount?: number | null
          paymentrefrence?: string | null
          reference_id?: string | null
          reference_number?: string | null
          reference_type?: string
          result?: string | null
          riskfrauddescription?: string | null
          transaction_receipt?: string | null
          transactionid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bank_ledger_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bank_ledger_currency_id_fkey"
            columns: ["currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
        ]
      }
      bank_ledger_update_jobs: {
        Row: {
          completed_at: string | null
          created_at: string
          created_by: string | null
          error_message: string | null
          error_records: number | null
          force_kill: boolean | null
          from_date_int: number | null
          id: string
          job_type: string
          processed_records: number | null
          started_at: string | null
          status: string
          to_date_int: number | null
          total_records: number | null
          updated_at: string
          updated_records: number | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          error_message?: string | null
          error_records?: number | null
          force_kill?: boolean | null
          from_date_int?: number | null
          id?: string
          job_type: string
          processed_records?: number | null
          started_at?: string | null
          status?: string
          to_date_int?: number | null
          total_records?: number | null
          updated_at?: string
          updated_records?: number | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          error_message?: string | null
          error_records?: number | null
          force_kill?: boolean | null
          from_date_int?: number | null
          id?: string
          job_type?: string
          processed_records?: number | null
          started_at?: string | null
          status?: string
          to_date_int?: number | null
          total_records?: number | null
          updated_at?: string
          updated_records?: number | null
        }
        Relationships: []
      }
      banks: {
        Row: {
          account_number: string | null
          allow_negative_balance: boolean | null
          bank_code: string
          bank_name: string
          bank_name_ar: string | null
          branch_name: string | null
          created_at: string | null
          created_by: string | null
          currency_id: string | null
          current_balance: number | null
          iban: string | null
          id: string
          is_active: boolean | null
          notes: string | null
          opening_balance: number | null
          swift_code: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          allow_negative_balance?: boolean | null
          bank_code: string
          bank_name: string
          bank_name_ar?: string | null
          branch_name?: string | null
          created_at?: string | null
          created_by?: string | null
          currency_id?: string | null
          current_balance?: number | null
          iban?: string | null
          id?: string
          is_active?: boolean | null
          notes?: string | null
          opening_balance?: number | null
          swift_code?: string | null
          updated_at?: string | null
        }
        Update: {
          account_number?: string | null
          allow_negative_balance?: boolean | null
          bank_code?: string
          bank_name?: string
          bank_name_ar?: string | null
          branch_name?: string | null
          created_at?: string | null
          created_by?: string | null
          currency_id?: string | null
          current_balance?: number | null
          iban?: string | null
          id?: string
          is_active?: boolean | null
          notes?: string | null
          opening_balance?: number | null
          swift_code?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "banks_currency_id_fkey"
            columns: ["currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_closing_training: {
        Row: {
          brand_id: string
          created_at: string
          created_by: string | null
          device_type: string | null
          display_mode: string | null
          expected_number: number | null
          id: string
          image_path: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand_id: string
          created_at?: string
          created_by?: string | null
          device_type?: string | null
          display_mode?: string | null
          expected_number?: number | null
          id?: string
          image_path: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          brand_id?: string
          created_at?: string
          created_by?: string | null
          device_type?: string | null
          display_mode?: string | null
          expected_number?: number | null
          id?: string
          image_path?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_closing_training_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_coin_balances: {
        Row: {
          api_key_id: string | null
          balance: number
          brand_id: string
          created_at: string
          id: string
          notes: string | null
          reorder_point_at_report: number | null
          reported_at: string
          source: string
          triggered_alert: boolean
        }
        ComputedFields: never
        Insert: {
          api_key_id?: string | null
          balance?: number
          brand_id: string
          created_at?: string
          id?: string
          notes?: string | null
          reorder_point_at_report?: number | null
          reported_at?: string
          source?: string
          triggered_alert?: boolean
        }
        Update: {
          api_key_id?: string | null
          balance?: number
          brand_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          reorder_point_at_report?: number | null
          reported_at?: string
          source?: string
          triggered_alert?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "brand_coin_balances_api_key_id_fkey"
            columns: ["api_key_id"]
            isOneToOne: false
            referencedRelation: "api_keys"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_coin_balances_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_coin_tiers: {
        Row: {
          brand_id: string
          coin_value: number
          created_at: string
          id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          brand_id: string
          coin_value: number
          created_at?: string
          id?: string
          sort_order?: number
        }
        Update: {
          brand_id?: string
          coin_value?: number
          created_at?: string
          id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "brand_coin_tiers_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_suppliers: {
        Row: {
          brand_id: string
          created_at: string
          id: string
          supplier_id: string
        }
        ComputedFields: never
        Insert: {
          brand_id: string
          created_at?: string
          id?: string
          supplier_id: string
        }
        Update: {
          brand_id?: string
          created_at?: string
          id?: string
          supplier_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_suppliers_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_suppliers_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_type: {
        Row: {
          created_at: string
          id: string
          odoo_sync_error_production: string | null
          odoo_sync_error_test: string | null
          status: string
          synced_to_odoo_production: boolean
          synced_to_odoo_test: boolean
          type_code: string
          type_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          odoo_sync_error_production?: string | null
          odoo_sync_error_test?: string | null
          status?: string
          synced_to_odoo_production?: boolean
          synced_to_odoo_test?: boolean
          type_code: string
          type_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          odoo_sync_error_production?: string | null
          odoo_sync_error_test?: string | null
          status?: string
          synced_to_odoo_production?: boolean
          synced_to_odoo_test?: boolean
          type_code?: string
          type_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      brands: {
        Row: {
          abc_analysis: string | null
          asus_brand_name: string | null
          average_consumption_per_day: number | null
          average_consumption_per_month: number | null
          brand_code: string | null
          brand_name: string
          brand_start_date: string | null
          brand_type_id: string | null
          cost_one_coins_sar: number | null
          created_at: string
          creation_source: string | null
          default_supplier_id: string | null
          id: string
          leadtime: number | null
          odoo_category_id: number | null
          one_usd_to_coins: number | null
          recharge_usd_value: number | null
          reorder_point: number | null
          safety_stock: number | null
          sales_one_coins_sar: number | null
          sales_usd_value_for_coins: number | null
          short_name: string | null
          skip_closing_image: boolean
          sku_start_with: string | null
          status: string
          supplier_hub_code: string | null
          updated_at: string
          usd_value_for_coins: number | null
        }
        ComputedFields: never
        Insert: {
          abc_analysis?: string | null
          asus_brand_name?: string | null
          average_consumption_per_day?: number | null
          average_consumption_per_month?: number | null
          brand_code?: string | null
          brand_name: string
          brand_start_date?: string | null
          brand_type_id?: string | null
          cost_one_coins_sar?: number | null
          created_at?: string
          creation_source?: string | null
          default_supplier_id?: string | null
          id?: string
          leadtime?: number | null
          odoo_category_id?: number | null
          one_usd_to_coins?: number | null
          recharge_usd_value?: number | null
          reorder_point?: number | null
          safety_stock?: number | null
          sales_one_coins_sar?: number | null
          sales_usd_value_for_coins?: number | null
          short_name?: string | null
          skip_closing_image?: boolean
          sku_start_with?: string | null
          status?: string
          supplier_hub_code?: string | null
          updated_at?: string
          usd_value_for_coins?: number | null
        }
        Update: {
          abc_analysis?: string | null
          asus_brand_name?: string | null
          average_consumption_per_day?: number | null
          average_consumption_per_month?: number | null
          brand_code?: string | null
          brand_name?: string
          brand_start_date?: string | null
          brand_type_id?: string | null
          cost_one_coins_sar?: number | null
          created_at?: string
          creation_source?: string | null
          default_supplier_id?: string | null
          id?: string
          leadtime?: number | null
          odoo_category_id?: number | null
          one_usd_to_coins?: number | null
          recharge_usd_value?: number | null
          reorder_point?: number | null
          safety_stock?: number | null
          sales_one_coins_sar?: number | null
          sales_usd_value_for_coins?: number | null
          short_name?: string | null
          skip_closing_image?: boolean
          sku_start_with?: string | null
          status?: string
          supplier_hub_code?: string | null
          updated_at?: string
          usd_value_for_coins?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "brands_brand_type_id_fkey"
            columns: ["brand_type_id"]
            isOneToOne: false
            referencedRelation: "brand_type"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brands_default_supplier_id_fkey"
            columns: ["default_supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      business_unit_cost_center_mapping: {
        Row: {
          business_unit_id: string
          cost_center_id: string
          created_at: string
          id: string
          payroll_dr_account: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_unit_id: string
          cost_center_id: string
          created_at?: string
          id?: string
          payroll_dr_account?: string | null
          updated_at?: string
        }
        Update: {
          business_unit_id?: string
          cost_center_id?: string
          created_at?: string
          id?: string
          payroll_dr_account?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_unit_cost_center_mapping_business_unit_id_fkey"
            columns: ["business_unit_id"]
            isOneToOne: false
            referencedRelation: "business_units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_unit_cost_center_mapping_cost_center_id_fkey"
            columns: ["cost_center_id"]
            isOneToOne: false
            referencedRelation: "cost_centers"
            referencedColumns: ["id"]
          },
        ]
      }
      business_units: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          unit_code: string | null
          unit_name: string
          unit_name_ar: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          unit_code?: string | null
          unit_name: string
          unit_name_ar?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          unit_code?: string | null
          unit_name?: string
          unit_name_ar?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      cancelled_orders: {
        Row: {
          created_at: string
          id: string
          order_number: string
          reason: string | null
          shift_name: string | null
          shift_session_id: string | null
          submitted_by: string
          submitted_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_number: string
          reason?: string | null
          shift_name?: string | null
          shift_session_id?: string | null
          submitted_by: string
          submitted_by_name?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          order_number?: string
          reason?: string | null
          shift_name?: string | null
          shift_session_id?: string | null
          submitted_by?: string
          submitted_by_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cancelled_orders_shift_session_id_fkey"
            columns: ["shift_session_id"]
            isOneToOne: false
            referencedRelation: "shift_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      coins_purchase_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_size: number | null
          file_type: string | null
          file_url: string
          id: string
          phase: string
          purchase_order_id: string
          uploaded_by: string | null
          uploaded_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_size?: number | null
          file_type?: string | null
          file_url: string
          id?: string
          phase?: string
          purchase_order_id: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string
          id?: string
          phase?: string
          purchase_order_id?: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coins_purchase_attachments_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "coins_purchase_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      coins_purchase_order_lines: {
        Row: {
          actual_receiving_date: string | null
          amount_in_currency: number | null
          base_amount_sar: number | null
          brand_id: string
          created_at: string
          id: string
          line_number: number
          notes: string | null
          purchase_order_id: string
          supplier_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actual_receiving_date?: string | null
          amount_in_currency?: number | null
          base_amount_sar?: number | null
          brand_id: string
          created_at?: string
          id?: string
          line_number?: number
          notes?: string | null
          purchase_order_id: string
          supplier_id?: string | null
          updated_at?: string
        }
        Update: {
          actual_receiving_date?: string | null
          amount_in_currency?: number | null
          base_amount_sar?: number | null
          brand_id?: string
          created_at?: string
          id?: string
          line_number?: number
          notes?: string | null
          purchase_order_id?: string
          supplier_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "coins_purchase_order_lines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coins_purchase_order_lines_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "coins_purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coins_purchase_order_lines_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      coins_purchase_orders: {
        Row: {
          amount_in_currency: number | null
          bank_id: string | null
          bank_transfer_fee: number | null
          bank_transfer_image: string | null
          base_amount_sar: number | null
          brand_id: string
          created_at: string
          created_by: string
          created_by_name: string | null
          currency_id: string | null
          current_phase: string
          exchange_rate: number | null
          id: string
          notes: string | null
          order_number: string
          phase_updated_at: string | null
          sending_confirmed: boolean | null
          sending_confirmed_at: string | null
          sending_confirmed_by: string | null
          sending_confirmed_name: string | null
          status: string
          supplier_id: string | null
          transfer_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_in_currency?: number | null
          bank_id?: string | null
          bank_transfer_fee?: number | null
          bank_transfer_image?: string | null
          base_amount_sar?: number | null
          brand_id: string
          created_at?: string
          created_by: string
          created_by_name?: string | null
          currency_id?: string | null
          current_phase?: string
          exchange_rate?: number | null
          id?: string
          notes?: string | null
          order_number: string
          phase_updated_at?: string | null
          sending_confirmed?: boolean | null
          sending_confirmed_at?: string | null
          sending_confirmed_by?: string | null
          sending_confirmed_name?: string | null
          status?: string
          supplier_id?: string | null
          transfer_date?: string | null
          updated_at?: string
        }
        Update: {
          amount_in_currency?: number | null
          bank_id?: string | null
          bank_transfer_fee?: number | null
          bank_transfer_image?: string | null
          base_amount_sar?: number | null
          brand_id?: string
          created_at?: string
          created_by?: string
          created_by_name?: string | null
          currency_id?: string | null
          current_phase?: string
          exchange_rate?: number | null
          id?: string
          notes?: string | null
          order_number?: string
          phase_updated_at?: string | null
          sending_confirmed?: boolean | null
          sending_confirmed_at?: string | null
          sending_confirmed_by?: string | null
          sending_confirmed_name?: string | null
          status?: string
          supplier_id?: string | null
          transfer_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "coins_purchase_orders_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coins_purchase_orders_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coins_purchase_orders_currency_id_fkey"
            columns: ["currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coins_purchase_orders_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      coins_purchase_phase_history: {
        Row: {
          action: string
          action_by: string
          action_by_name: string | null
          created_at: string
          from_phase: string | null
          id: string
          notes: string | null
          purchase_order_id: string
          to_phase: string
        }
        ComputedFields: never
        Insert: {
          action: string
          action_by: string
          action_by_name?: string | null
          created_at?: string
          from_phase?: string | null
          id?: string
          notes?: string | null
          purchase_order_id: string
          to_phase: string
        }
        Update: {
          action?: string
          action_by?: string
          action_by_name?: string | null
          created_at?: string
          from_phase?: string | null
          id?: string
          notes?: string | null
          purchase_order_id?: string
          to_phase?: string
        }
        Relationships: [
          {
            foreignKeyName: "coins_purchase_phase_history_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "coins_purchase_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      coins_purchase_receiving: {
        Row: {
          brand_id: string | null
          confirmed_at: string | null
          confirmed_by: string | null
          confirmed_by_name: string | null
          created_at: string
          id: string
          is_confirmed: boolean | null
          notes: string | null
          purchase_order_id: string
          received_at: string
          received_by: string
          received_by_name: string | null
          receiving_image: string | null
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          confirmed_at?: string | null
          confirmed_by?: string | null
          confirmed_by_name?: string | null
          created_at?: string
          id?: string
          is_confirmed?: boolean | null
          notes?: string | null
          purchase_order_id: string
          received_at?: string
          received_by: string
          received_by_name?: string | null
          receiving_image?: string | null
        }
        Update: {
          brand_id?: string | null
          confirmed_at?: string | null
          confirmed_by?: string | null
          confirmed_by_name?: string | null
          created_at?: string
          id?: string
          is_confirmed?: boolean | null
          notes?: string | null
          purchase_order_id?: string
          received_at?: string
          received_by?: string
          received_by_name?: string | null
          receiving_image?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coins_purchase_receiving_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coins_purchase_receiving_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "coins_purchase_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      coins_sheet_line_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_size: number | null
          file_type: string | null
          file_url: string
          id: string
          line_id: string
          sheet_order_id: string
          uploaded_by: string | null
          uploaded_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_size?: number | null
          file_type?: string | null
          file_url: string
          id?: string
          line_id: string
          sheet_order_id: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string
          id?: string
          line_id?: string
          sheet_order_id?: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coins_sheet_line_attachments_line_id_fkey"
            columns: ["line_id"]
            isOneToOne: false
            referencedRelation: "coins_sheet_order_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coins_sheet_line_attachments_sheet_order_id_fkey"
            columns: ["sheet_order_id"]
            isOneToOne: false
            referencedRelation: "coins_sheet_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      coins_sheet_order_lines: {
        Row: {
          brand_id: string
          coins: number
          created_at: string
          currency_id: string | null
          extra_coins: number | null
          id: string
          line_number: number
          notes: string | null
          rate: number
          receiving_date: string | null
          sar_rate: number
          seller_name: string
          sheet_order_id: string
          total_sar: number
          updated_at: string
          usd_payment_amount: number | null
        }
        ComputedFields: never
        Insert: {
          brand_id: string
          coins?: number
          created_at?: string
          currency_id?: string | null
          extra_coins?: number | null
          id?: string
          line_number?: number
          notes?: string | null
          rate?: number
          receiving_date?: string | null
          sar_rate?: number
          seller_name: string
          sheet_order_id: string
          total_sar?: number
          updated_at?: string
          usd_payment_amount?: number | null
        }
        Update: {
          brand_id?: string
          coins?: number
          created_at?: string
          currency_id?: string | null
          extra_coins?: number | null
          id?: string
          line_number?: number
          notes?: string | null
          rate?: number
          receiving_date?: string | null
          sar_rate?: number
          seller_name?: string
          sheet_order_id?: string
          total_sar?: number
          updated_at?: string
          usd_payment_amount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "coins_sheet_order_lines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coins_sheet_order_lines_currency_id_fkey"
            columns: ["currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coins_sheet_order_lines_sheet_order_id_fkey"
            columns: ["sheet_order_id"]
            isOneToOne: false
            referencedRelation: "coins_sheet_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      coins_sheet_orders: {
        Row: {
          accounting_approved_at: string | null
          accounting_approved_by: string | null
          accounting_approved_name: string | null
          accounting_notes: string | null
          bank_transfer_image: string | null
          brand_id: string | null
          coins_rate: number | null
          created_at: string
          created_by: string
          created_by_name: string | null
          creator_confirmed: boolean | null
          creator_confirmed_at: string | null
          current_phase: string
          extra_coins_rate: number | null
          id: string
          notes: string | null
          order_number: string
          phase_updated_at: string | null
          receiving_date: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accounting_approved_at?: string | null
          accounting_approved_by?: string | null
          accounting_approved_name?: string | null
          accounting_notes?: string | null
          bank_transfer_image?: string | null
          brand_id?: string | null
          coins_rate?: number | null
          created_at?: string
          created_by: string
          created_by_name?: string | null
          creator_confirmed?: boolean | null
          creator_confirmed_at?: string | null
          current_phase?: string
          extra_coins_rate?: number | null
          id?: string
          notes?: string | null
          order_number: string
          phase_updated_at?: string | null
          receiving_date?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          accounting_approved_at?: string | null
          accounting_approved_by?: string | null
          accounting_approved_name?: string | null
          accounting_notes?: string | null
          bank_transfer_image?: string | null
          brand_id?: string | null
          coins_rate?: number | null
          created_at?: string
          created_by?: string
          created_by_name?: string | null
          creator_confirmed?: boolean | null
          creator_confirmed_at?: string | null
          current_phase?: string
          extra_coins_rate?: number | null
          id?: string
          notes?: string | null
          order_number?: string
          phase_updated_at?: string | null
          receiving_date?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "coins_sheet_orders_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      coins_sheet_payment_terms: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          id: string
          is_remaining: boolean
          line_id: string | null
          notes: string | null
          payment_date: string
          sheet_order_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          created_by?: string | null
          id?: string
          is_remaining?: boolean
          line_id?: string | null
          notes?: string | null
          payment_date: string
          sheet_order_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          id?: string
          is_remaining?: boolean
          line_id?: string | null
          notes?: string | null
          payment_date?: string
          sheet_order_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "coins_sheet_payment_terms_line_id_fkey"
            columns: ["line_id"]
            isOneToOne: false
            referencedRelation: "coins_sheet_order_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coins_sheet_payment_terms_sheet_order_id_fkey"
            columns: ["sheet_order_id"]
            isOneToOne: false
            referencedRelation: "coins_sheet_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      coins_sheet_workflow_assignments: {
        Row: {
          created_at: string
          id: string
          phase: string
          updated_at: string
          user_id: string
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          phase: string
          updated_at?: string
          user_id: string
          user_name?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          phase?: string
          updated_at?: string
          user_id?: string
          user_name?: string | null
        }
        Relationships: []
      }
      coins_workflow_assignments: {
        Row: {
          brand_id: string
          created_at: string
          id: string
          phase: string
          updated_at: string
          user_id: string
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          brand_id: string
          created_at?: string
          id?: string
          phase: string
          updated_at?: string
          user_id: string
          user_name?: string | null
        }
        Update: {
          brand_id?: string
          created_at?: string
          id?: string
          phase?: string
          updated_at?: string
          user_id?: string
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coins_workflow_assignments_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      coins_workflow_supervisors: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          updated_at: string
          user_id: string
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id: string
          user_name?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id?: string
          user_name?: string | null
        }
        Relationships: []
      }
      companies: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      company_news: {
        Row: {
          content: string
          created_at: string
          created_by: string
          id: string
          image_url: string | null
          is_published: boolean
          published_at: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          created_by: string
          id?: string
          image_url?: string | null
          is_published?: boolean
          published_at?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          image_url?: string | null
          is_published?: boolean
          published_at?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      company_wfh_days: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          wfh_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          wfh_date: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          wfh_date?: string
        }
        Relationships: []
      }
      company_wfh_recurring: {
        Row: {
          created_at: string
          created_by: string | null
          day_of_week: number
          description: string | null
          id: string
          is_active: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          day_of_week: number
          description?: string | null
          id?: string
          is_active?: boolean
        }
        Update: {
          created_at?: string
          created_by?: string | null
          day_of_week?: number
          description?: string | null
          id?: string
          is_active?: boolean
        }
        Relationships: []
      }
      cost_centers: {
        Row: {
          cost_center_code: string
          cost_center_name: string
          cost_center_name_ar: string | null
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          cost_center_code: string
          cost_center_name: string
          cost_center_name_ar?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cost_center_code?: string
          cost_center_name?: string
          cost_center_name_ar?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      crm_case_links: {
        Row: {
          case_id: string
          created_at: string | null
          created_by: string | null
          id: string
          link_type: string
          linked_id: string
          linked_title: string | null
        }
        ComputedFields: never
        Insert: {
          case_id: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          link_type: string
          linked_id: string
          linked_title?: string | null
        }
        Update: {
          case_id?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          link_type?: string
          linked_id?: string
          linked_title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "crm_case_links_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "crm_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_case_notes: {
        Row: {
          case_id: string
          content: string
          created_at: string | null
          created_by: string
          created_by_name: string | null
          id: string
          metadata: Json | null
          note_type: string
        }
        ComputedFields: never
        Insert: {
          case_id: string
          content: string
          created_at?: string | null
          created_by: string
          created_by_name?: string | null
          id?: string
          metadata?: Json | null
          note_type?: string
        }
        Update: {
          case_id?: string
          content?: string
          created_at?: string | null
          created_by?: string
          created_by_name?: string | null
          id?: string
          metadata?: Json | null
          note_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_case_notes_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "crm_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_cases: {
        Row: {
          assigned_to: string | null
          assigned_to_name: string | null
          brand_id: string | null
          case_number: string
          case_type: string
          closed_at: string | null
          created_at: string | null
          created_by: string
          created_by_name: string | null
          customer_email: string | null
          customer_id: string | null
          customer_name: string | null
          customer_phone: string | null
          description: string | null
          id: string
          priority: string
          product_id: string | null
          resolved_at: string | null
          shift_session_id: string | null
          stage_id: string | null
          subject: string
          ticket_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          assigned_to_name?: string | null
          brand_id?: string | null
          case_number: string
          case_type?: string
          closed_at?: string | null
          created_at?: string | null
          created_by: string
          created_by_name?: string | null
          customer_email?: string | null
          customer_id?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          description?: string | null
          id?: string
          priority?: string
          product_id?: string | null
          resolved_at?: string | null
          shift_session_id?: string | null
          stage_id?: string | null
          subject: string
          ticket_id?: string | null
          updated_at?: string | null
        }
        Update: {
          assigned_to?: string | null
          assigned_to_name?: string | null
          brand_id?: string | null
          case_number?: string
          case_type?: string
          closed_at?: string | null
          created_at?: string | null
          created_by?: string
          created_by_name?: string | null
          customer_email?: string | null
          customer_id?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          description?: string | null
          id?: string
          priority?: string
          product_id?: string | null
          resolved_at?: string | null
          shift_session_id?: string | null
          stage_id?: string | null
          subject?: string
          ticket_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "crm_cases_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_cases_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "crm_pipeline_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_customer_followup: {
        Row: {
          created_at: string
          created_by: string | null
          customer_name: string | null
          customer_phone: string
          id: string
          next_action: string | null
          notes: string | null
          reminder_date: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          customer_name?: string | null
          customer_phone: string
          id?: string
          next_action?: string | null
          notes?: string | null
          reminder_date?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          customer_name?: string | null
          customer_phone?: string
          id?: string
          next_action?: string | null
          notes?: string | null
          reminder_date?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      crm_pipeline_stages: {
        Row: {
          color: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          is_closed: boolean | null
          stage_name: string
          stage_name_ar: string | null
          stage_order: number
          stage_type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          is_closed?: boolean | null
          stage_name: string
          stage_name_ar?: string | null
          stage_order?: number
          stage_type?: string
          updated_at?: string | null
        }
        Update: {
          color?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          is_closed?: boolean | null
          stage_name?: string
          stage_name_ar?: string | null
          stage_order?: number
          stage_type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      currencies: {
        Row: {
          created_at: string
          currency_code: string
          currency_name: string
          currency_name_ar: string | null
          id: string
          is_active: boolean
          is_base: boolean
          symbol: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency_code: string
          currency_name: string
          currency_name_ar?: string | null
          id?: string
          is_active?: boolean
          is_base?: boolean
          symbol?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          currency_code?: string
          currency_name?: string
          currency_name_ar?: string | null
          id?: string
          is_active?: boolean
          is_base?: boolean
          symbol?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      currency_rates: {
        Row: {
          conversion_operator: string
          created_at: string
          currency_id: string
          effective_date: string
          id: string
          rate_to_base: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          conversion_operator?: string
          created_at?: string
          currency_id: string
          effective_date?: string
          id?: string
          rate_to_base?: number
          updated_at?: string
        }
        Update: {
          conversion_operator?: string
          created_at?: string
          currency_id?: string
          effective_date?: string
          id?: string
          rate_to_base?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "currency_rates_currency_id_fkey"
            columns: ["currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          block_reason: string | null
          created_at: string
          creation_date: string
          customer_group: string | null
          customer_name: string
          customer_phone: string
          email: string | null
          id: string
          is_blocked: boolean
          last_transaction: string | null
          partner_id: number | null
          partner_profile_id: number | null
          res_partner_id: number | null
          status: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          block_reason?: string | null
          created_at?: string
          creation_date: string
          customer_group?: string | null
          customer_name: string
          customer_phone: string
          email?: string | null
          id?: string
          is_blocked?: boolean
          last_transaction?: string | null
          partner_id?: number | null
          partner_profile_id?: number | null
          res_partner_id?: number | null
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          block_reason?: string | null
          created_at?: string
          creation_date?: string
          customer_group?: string | null
          customer_name?: string
          customer_phone?: string
          email?: string | null
          id?: string
          is_blocked?: boolean
          last_transaction?: string | null
          partner_id?: number | null
          partner_profile_id?: number | null
          res_partner_id?: number | null
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      daily_sync_jobs: {
        Row: {
          completed_at: string | null
          completed_days: number | null
          created_at: string
          current_day: string | null
          day_statuses: Json | null
          error_message: string | null
          failed_days: number | null
          failed_orders: number | null
          from_date: string
          id: string
          skipped_orders: number | null
          started_at: string | null
          status: string
          successful_orders: number | null
          to_date: string
          total_days: number | null
          total_orders: number | null
          updated_at: string
          user_email: string
          user_id: string
          user_name: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          completed_days?: number | null
          created_at?: string
          current_day?: string | null
          day_statuses?: Json | null
          error_message?: string | null
          failed_days?: number | null
          failed_orders?: number | null
          from_date: string
          id?: string
          skipped_orders?: number | null
          started_at?: string | null
          status?: string
          successful_orders?: number | null
          to_date: string
          total_days?: number | null
          total_orders?: number | null
          updated_at?: string
          user_email: string
          user_id: string
          user_name: string
        }
        Update: {
          completed_at?: string | null
          completed_days?: number | null
          created_at?: string
          current_day?: string | null
          day_statuses?: Json | null
          error_message?: string | null
          failed_days?: number | null
          failed_orders?: number | null
          from_date?: string
          id?: string
          skipped_orders?: number | null
          started_at?: string | null
          status?: string
          successful_orders?: number | null
          to_date?: string
          total_days?: number | null
          total_orders?: number | null
          updated_at?: string
          user_email?: string
          user_id?: string
          user_name?: string
        }
        Relationships: []
      }
      deduction_rules: {
        Row: {
          created_at: string
          deduction_type: string
          deduction_value: number
          id: string
          is_absence_with_notice: boolean
          is_absence_without_notice: boolean
          is_active: boolean
          is_overtime: boolean | null
          max_minutes: number | null
          min_minutes: number | null
          overtime_multiplier: number | null
          rule_name: string
          rule_name_ar: string | null
          rule_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deduction_type: string
          deduction_value: number
          id?: string
          is_absence_with_notice?: boolean
          is_absence_without_notice?: boolean
          is_active?: boolean
          is_overtime?: boolean | null
          max_minutes?: number | null
          min_minutes?: number | null
          overtime_multiplier?: number | null
          rule_name: string
          rule_name_ar?: string | null
          rule_type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          deduction_type?: string
          deduction_value?: number
          id?: string
          is_absence_with_notice?: boolean
          is_absence_without_notice?: boolean
          is_active?: boolean
          is_overtime?: boolean | null
          max_minutes?: number | null
          min_minutes?: number | null
          overtime_multiplier?: number | null
          rule_name?: string
          rule_name_ar?: string | null
          rule_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      deleted_email_ids: {
        Row: {
          deleted_at: string
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          deleted_at?: string
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          deleted_at?: string
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: []
      }
      department_admins: {
        Row: {
          admin_order: number
          approve_employee_request: boolean
          created_at: string
          department_id: string
          id: string
          is_department_manager: boolean
          is_purchase_admin: boolean
          requires_cost_center: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_order?: number
          approve_employee_request?: boolean
          created_at?: string
          department_id: string
          id?: string
          is_department_manager?: boolean
          is_purchase_admin?: boolean
          requires_cost_center?: boolean
          user_id: string
        }
        Update: {
          admin_order?: number
          approve_employee_request?: boolean
          created_at?: string
          department_id?: string
          id?: string
          is_department_manager?: boolean
          is_purchase_admin?: boolean
          requires_cost_center?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "department_admins_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      department_members: {
        Row: {
          created_at: string
          department_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          department_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "department_members_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      department_task_phases: {
        Row: {
          created_at: string
          department_id: string
          id: string
          is_active: boolean
          phase_color: string
          phase_key: string
          phase_name: string
          phase_name_ar: string | null
          phase_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department_id: string
          id?: string
          is_active?: boolean
          phase_color?: string
          phase_key: string
          phase_name: string
          phase_name_ar?: string | null
          phase_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          department_id?: string
          id?: string
          is_active?: boolean
          phase_color?: string
          phase_key?: string
          phase_name?: string
          phase_name_ar?: string | null
          phase_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "department_task_phases_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      departments: {
        Row: {
          color: string | null
          created_at: string
          department_code: string
          department_name: string
          department_name_ar: string | null
          description: string | null
          display_order: number | null
          id: string
          is_active: boolean
          is_outsource: boolean
          parent_department_id: string | null
          position_x: number | null
          position_y: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          department_code: string
          department_name: string
          department_name_ar?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean
          is_outsource?: boolean
          parent_department_id?: string | null
          position_x?: number | null
          position_y?: number | null
          updated_at?: string
        }
        Update: {
          color?: string | null
          created_at?: string
          department_code?: string
          department_name?: string
          department_name_ar?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean
          is_outsource?: boolean
          parent_department_id?: string | null
          position_x?: number | null
          position_y?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "departments_parent_department_id_fkey"
            columns: ["parent_department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      document_types: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean | null
          is_mandatory: boolean | null
          type_name: string
          type_name_ar: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_mandatory?: boolean | null
          type_name: string
          type_name_ar?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_mandatory?: boolean | null
          type_name?: string
          type_name_ar?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      email_attachments: {
        Row: {
          content_type: string | null
          created_at: string
          email_id: string
          filename: string
          id: string
          size_bytes: number | null
          storage_path: string | null
        }
        ComputedFields: never
        Insert: {
          content_type?: string | null
          created_at?: string
          email_id: string
          filename: string
          id?: string
          size_bytes?: number | null
          storage_path?: string | null
        }
        Update: {
          content_type?: string | null
          created_at?: string
          email_id?: string
          filename?: string
          id?: string
          size_bytes?: number | null
          storage_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_attachments_email_id_fkey"
            columns: ["email_id"]
            isOneToOne: false
            referencedRelation: "emails"
            referencedColumns: ["id"]
          },
        ]
      }
      email_contacts: {
        Row: {
          created_at: string
          created_by: string | null
          display_name: string | null
          email: string
          id: string
          is_active: boolean
          notes: string | null
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          email: string
          id?: string
          is_active?: boolean
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          email?: string
          id?: string
          is_active?: boolean
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      emails: {
        Row: {
          bcc_addresses: Json | null
          body_html: string | null
          body_text: string | null
          cc_addresses: Json | null
          config_id: string | null
          created_at: string
          email_date: string
          folder: string
          from_address: string
          from_name: string | null
          has_attachments: boolean
          id: string
          is_draft: boolean
          is_read: boolean
          is_starred: boolean
          linked_task_id: string | null
          linked_ticket_id: string | null
          message_id: string
          subject: string | null
          to_addresses: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bcc_addresses?: Json | null
          body_html?: string | null
          body_text?: string | null
          cc_addresses?: Json | null
          config_id?: string | null
          created_at?: string
          email_date: string
          folder?: string
          from_address: string
          from_name?: string | null
          has_attachments?: boolean
          id?: string
          is_draft?: boolean
          is_read?: boolean
          is_starred?: boolean
          linked_task_id?: string | null
          linked_ticket_id?: string | null
          message_id: string
          subject?: string | null
          to_addresses?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          bcc_addresses?: Json | null
          body_html?: string | null
          body_text?: string | null
          cc_addresses?: Json | null
          config_id?: string | null
          created_at?: string
          email_date?: string
          folder?: string
          from_address?: string
          from_name?: string | null
          has_attachments?: boolean
          id?: string
          is_draft?: boolean
          is_read?: boolean
          is_starred?: boolean
          linked_task_id?: string | null
          linked_ticket_id?: string | null
          message_id?: string
          subject?: string | null
          to_addresses?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "emails_config_id_fkey"
            columns: ["config_id"]
            isOneToOne: false
            referencedRelation: "user_email_configs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emails_linked_task_id_fkey"
            columns: ["linked_task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emails_linked_ticket_id_fkey"
            columns: ["linked_ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_contacts: {
        Row: {
          contact_address: string | null
          contact_name: string
          contact_phone: string | null
          contact_type: string
          created_at: string
          employee_id: string
          id: string
          is_emergency_contact: boolean | null
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_address?: string | null
          contact_name: string
          contact_phone?: string | null
          contact_type: string
          created_at?: string
          employee_id: string
          id?: string
          is_emergency_contact?: boolean | null
          notes?: string | null
          updated_at?: string
        }
        Update: {
          contact_address?: string | null
          contact_name?: string
          contact_phone?: string | null
          contact_type?: string
          created_at?: string
          employee_id?: string
          id?: string
          is_emergency_contact?: boolean | null
          notes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_contacts_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_documents: {
        Row: {
          created_at: string
          document_type_id: string
          employee_id: string
          expiry_date: string | null
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          notes: string | null
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_type_id: string
          employee_id: string
          expiry_date?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          notes?: string | null
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          document_type_id?: string
          employee_id?: string
          expiry_date?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          notes?: string | null
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employee_documents_document_type_id_fkey"
            columns: ["document_type_id"]
            isOneToOne: false
            referencedRelation: "document_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_documents_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_job_history: {
        Row: {
          change_reason: string | null
          created_at: string
          created_by: string | null
          department_id: string | null
          employee_id: string
          end_date: string | null
          id: string
          job_position_id: string | null
          notes: string | null
          salary: number | null
          start_date: string
        }
        ComputedFields: never
        Insert: {
          change_reason?: string | null
          created_at?: string
          created_by?: string | null
          department_id?: string | null
          employee_id: string
          end_date?: string | null
          id?: string
          job_position_id?: string | null
          notes?: string | null
          salary?: number | null
          start_date: string
        }
        Update: {
          change_reason?: string | null
          created_at?: string
          created_by?: string | null
          department_id?: string | null
          employee_id?: string
          end_date?: string | null
          id?: string
          job_position_id?: string | null
          notes?: string | null
          salary?: number | null
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_job_history_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_job_history_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_job_history_job_position_id_fkey"
            columns: ["job_position_id"]
            isOneToOne: false
            referencedRelation: "job_positions"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_requests: {
        Row: {
          actual_arrival_time: string | null
          approval_comments: string | null
          attachment_url: string | null
          created_at: string | null
          current_approval_level: number | null
          current_phase: string | null
          deduction_amount: number | null
          deduction_date: string | null
          deduction_rule_id: string | null
          delay_date: string | null
          delay_minutes: number | null
          department_id: string | null
          employee_id: string
          end_date: string | null
          escalation_count: number | null
          escalation_sent_at: string | null
          expense_amount: number | null
          expense_currency_id: string | null
          expense_description: string | null
          expense_receipt_url: string | null
          hr_approved_at: string | null
          hr_approved_by: string | null
          id: string
          manager_approved_at: string | null
          manager_approved_by: string | null
          reason: string | null
          rejected_at: string | null
          rejected_by: string | null
          rejection_reason: string | null
          request_date: string | null
          request_number: string
          request_type: string
          start_date: string | null
          status: string
          submitted_by_id: string | null
          total_days: number | null
          updated_at: string | null
          vacation_code_id: string | null
        }
        ComputedFields: never
        Insert: {
          actual_arrival_time?: string | null
          approval_comments?: string | null
          attachment_url?: string | null
          created_at?: string | null
          current_approval_level?: number | null
          current_phase?: string | null
          deduction_amount?: number | null
          deduction_date?: string | null
          deduction_rule_id?: string | null
          delay_date?: string | null
          delay_minutes?: number | null
          department_id?: string | null
          employee_id: string
          end_date?: string | null
          escalation_count?: number | null
          escalation_sent_at?: string | null
          expense_amount?: number | null
          expense_currency_id?: string | null
          expense_description?: string | null
          expense_receipt_url?: string | null
          hr_approved_at?: string | null
          hr_approved_by?: string | null
          id?: string
          manager_approved_at?: string | null
          manager_approved_by?: string | null
          reason?: string | null
          rejected_at?: string | null
          rejected_by?: string | null
          rejection_reason?: string | null
          request_date?: string | null
          request_number: string
          request_type: string
          start_date?: string | null
          status?: string
          submitted_by_id?: string | null
          total_days?: number | null
          updated_at?: string | null
          vacation_code_id?: string | null
        }
        Update: {
          actual_arrival_time?: string | null
          approval_comments?: string | null
          attachment_url?: string | null
          created_at?: string | null
          current_approval_level?: number | null
          current_phase?: string | null
          deduction_amount?: number | null
          deduction_date?: string | null
          deduction_rule_id?: string | null
          delay_date?: string | null
          delay_minutes?: number | null
          department_id?: string | null
          employee_id?: string
          end_date?: string | null
          escalation_count?: number | null
          escalation_sent_at?: string | null
          expense_amount?: number | null
          expense_currency_id?: string | null
          expense_description?: string | null
          expense_receipt_url?: string | null
          hr_approved_at?: string | null
          hr_approved_by?: string | null
          id?: string
          manager_approved_at?: string | null
          manager_approved_by?: string | null
          reason?: string | null
          rejected_at?: string | null
          rejected_by?: string | null
          rejection_reason?: string | null
          request_date?: string | null
          request_number?: string
          request_type?: string
          start_date?: string | null
          status?: string
          submitted_by_id?: string | null
          total_days?: number | null
          updated_at?: string | null
          vacation_code_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employee_requests_deduction_rule_id_fkey"
            columns: ["deduction_rule_id"]
            isOneToOne: false
            referencedRelation: "deduction_rules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_requests_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_requests_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_requests_expense_currency_id_fkey"
            columns: ["expense_currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_requests_submitted_by_id_fkey"
            columns: ["submitted_by_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_requests_vacation_code_id_fkey"
            columns: ["vacation_code_id"]
            isOneToOne: false
            referencedRelation: "vacation_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_vacation_types: {
        Row: {
          balance: number | null
          created_at: string
          custom_days: number | null
          employee_id: string
          id: string
          updated_at: string | null
          used_days: number | null
          vacation_code_id: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          balance?: number | null
          created_at?: string
          custom_days?: number | null
          employee_id: string
          id?: string
          updated_at?: string | null
          used_days?: number | null
          vacation_code_id: string
          year?: number | null
        }
        Update: {
          balance?: number | null
          created_at?: string
          custom_days?: number | null
          employee_id?: string
          id?: string
          updated_at?: string | null
          used_days?: number | null
          vacation_code_id?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "employee_vacation_types_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employee_vacation_types_vacation_code_id_fkey"
            columns: ["vacation_code_id"]
            isOneToOne: false
            referencedRelation: "vacation_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_wfh_days: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          employee_id: string
          id: string
          updated_at: string
          wfh_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          employee_id: string
          id?: string
          updated_at?: string
          wfh_date: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          employee_id?: string
          id?: string
          updated_at?: string
          wfh_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_wfh_days_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employees: {
        Row: {
          address: string | null
          attendance_type_id: string | null
          basic_salary: number | null
          company_id: string | null
          cost_center_id: string | null
          created_at: string
          currency: string | null
          date_of_birth: string | null
          department_id: string | null
          dopay_employee_number: string | null
          email: string | null
          employee_number: string
          employment_status: Database["public"]["Enums"]["employment_status"]
          first_name: string
          first_name_ar: string | null
          fixed_shift_end: string | null
          fixed_shift_start: string | null
          gender: string | null
          id: string
          insurance_end_date: string | null
          insurance_start_date: string | null
          job_position_id: string | null
          job_start_date: string
          last_name: string
          last_name_ar: string | null
          manager_id: string | null
          marital_status: string | null
          medical_insurance_plan_id: string | null
          mobile: string | null
          national_id: string | null
          nationality: string | null
          notes: string | null
          passport_number: string | null
          payroll_country: string | null
          phone: string | null
          photo_url: string | null
          religion: string | null
          requires_attendance_signin: boolean | null
          salary_currency_id: string | null
          shift_plan_id: string | null
          shift_type: Database["public"]["Enums"]["shift_type"]
          termination_date: string | null
          updated_at: string
          user_id: string | null
          vacation_balance: number | null
          vacation_code_id: string | null
          work_mobile: string | null
          working_business_unit_id: string | null
          zk_employee_code: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          attendance_type_id?: string | null
          basic_salary?: number | null
          company_id?: string | null
          cost_center_id?: string | null
          created_at?: string
          currency?: string | null
          date_of_birth?: string | null
          department_id?: string | null
          dopay_employee_number?: string | null
          email?: string | null
          employee_number: string
          employment_status?: Database["public"]["Enums"]["employment_status"]
          first_name: string
          first_name_ar?: string | null
          fixed_shift_end?: string | null
          fixed_shift_start?: string | null
          gender?: string | null
          id?: string
          insurance_end_date?: string | null
          insurance_start_date?: string | null
          job_position_id?: string | null
          job_start_date: string
          last_name: string
          last_name_ar?: string | null
          manager_id?: string | null
          marital_status?: string | null
          medical_insurance_plan_id?: string | null
          mobile?: string | null
          national_id?: string | null
          nationality?: string | null
          notes?: string | null
          passport_number?: string | null
          payroll_country?: string | null
          phone?: string | null
          photo_url?: string | null
          religion?: string | null
          requires_attendance_signin?: boolean | null
          salary_currency_id?: string | null
          shift_plan_id?: string | null
          shift_type?: Database["public"]["Enums"]["shift_type"]
          termination_date?: string | null
          updated_at?: string
          user_id?: string | null
          vacation_balance?: number | null
          vacation_code_id?: string | null
          work_mobile?: string | null
          working_business_unit_id?: string | null
          zk_employee_code?: string | null
        }
        Update: {
          address?: string | null
          attendance_type_id?: string | null
          basic_salary?: number | null
          company_id?: string | null
          cost_center_id?: string | null
          created_at?: string
          currency?: string | null
          date_of_birth?: string | null
          department_id?: string | null
          dopay_employee_number?: string | null
          email?: string | null
          employee_number?: string
          employment_status?: Database["public"]["Enums"]["employment_status"]
          first_name?: string
          first_name_ar?: string | null
          fixed_shift_end?: string | null
          fixed_shift_start?: string | null
          gender?: string | null
          id?: string
          insurance_end_date?: string | null
          insurance_start_date?: string | null
          job_position_id?: string | null
          job_start_date?: string
          last_name?: string
          last_name_ar?: string | null
          manager_id?: string | null
          marital_status?: string | null
          medical_insurance_plan_id?: string | null
          mobile?: string | null
          national_id?: string | null
          nationality?: string | null
          notes?: string | null
          passport_number?: string | null
          payroll_country?: string | null
          phone?: string | null
          photo_url?: string | null
          religion?: string | null
          requires_attendance_signin?: boolean | null
          salary_currency_id?: string | null
          shift_plan_id?: string | null
          shift_type?: Database["public"]["Enums"]["shift_type"]
          termination_date?: string | null
          updated_at?: string
          user_id?: string | null
          vacation_balance?: number | null
          vacation_code_id?: string | null
          work_mobile?: string | null
          working_business_unit_id?: string | null
          zk_employee_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employees_attendance_type_id_fkey"
            columns: ["attendance_type_id"]
            isOneToOne: false
            referencedRelation: "attendance_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_cost_center_id_fkey"
            columns: ["cost_center_id"]
            isOneToOne: false
            referencedRelation: "cost_centers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_job_position_id_fkey"
            columns: ["job_position_id"]
            isOneToOne: false
            referencedRelation: "job_positions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_medical_insurance_plan_id_fkey"
            columns: ["medical_insurance_plan_id"]
            isOneToOne: false
            referencedRelation: "medical_insurance_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_salary_currency_id_fkey"
            columns: ["salary_currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_shift_plan_id_fkey"
            columns: ["shift_plan_id"]
            isOneToOne: false
            referencedRelation: "shift_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_vacation_code_id_fkey"
            columns: ["vacation_code_id"]
            isOneToOne: false
            referencedRelation: "vacation_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_working_business_unit_id_fkey"
            columns: ["working_business_unit_id"]
            isOneToOne: false
            referencedRelation: "business_units"
            referencedColumns: ["id"]
          },
        ]
      }
      encryption_keys: {
        Row: {
          created_at: string | null
          id: string
          key_name: string
          key_value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          key_name: string
          key_value: string
        }
        Update: {
          created_at?: string | null
          id?: string
          key_name?: string
          key_value?: string
        }
        Relationships: []
      }
      excel_column_mappings: {
        Row: {
          created_at: string
          data_type: string
          excel_column: string
          fixed_value: string | null
          id: string
          is_json_column: boolean
          is_pk: boolean
          json_split_keys: string[] | null
          sheet_id: string
          source_type: string
          table_column: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_type: string
          excel_column: string
          fixed_value?: string | null
          id?: string
          is_json_column?: boolean
          is_pk?: boolean
          json_split_keys?: string[] | null
          sheet_id: string
          source_type?: string
          table_column: string
        }
        Update: {
          created_at?: string
          data_type?: string
          excel_column?: string
          fixed_value?: string | null
          id?: string
          is_json_column?: boolean
          is_pk?: boolean
          json_split_keys?: string[] | null
          sheet_id?: string
          source_type?: string
          table_column?: string
        }
        Relationships: [
          {
            foreignKeyName: "excel_column_mappings_sheet_id_fkey"
            columns: ["sheet_id"]
            isOneToOne: false
            referencedRelation: "excel_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      excel_sheets: {
        Row: {
          check_brand: boolean
          check_customer: boolean
          check_product: boolean
          created_at: string
          file_name: string
          id: string
          sheet_code: string
          sheet_name: string
          skip_first_row: boolean
          status: string | null
          target_table: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          check_brand?: boolean
          check_customer?: boolean
          check_product?: boolean
          created_at?: string
          file_name: string
          id?: string
          sheet_code: string
          sheet_name: string
          skip_first_row?: boolean
          status?: string | null
          target_table?: string | null
          updated_at?: string
        }
        Update: {
          check_brand?: boolean
          check_customer?: boolean
          check_product?: boolean
          created_at?: string
          file_name?: string
          id?: string
          sheet_code?: string
          sheet_name?: string
          skip_first_row?: boolean
          status?: string | null
          target_table?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      expense_categories: {
        Row: {
          category_code: string
          category_name: string
          category_name_ar: string | null
          code_prefix: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          is_parent: boolean
          parent_category_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category_code: string
          category_name: string
          category_name_ar?: string | null
          code_prefix?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          is_parent?: boolean
          parent_category_id?: string | null
          updated_at?: string | null
        }
        Update: {
          category_code?: string
          category_name?: string
          category_name_ar?: string | null
          code_prefix?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          is_parent?: boolean
          parent_category_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expense_categories_parent_category_id_fkey"
            columns: ["parent_category_id"]
            isOneToOne: false
            referencedRelation: "expense_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_entries: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          bank_id: string | null
          cost_center_id: string | null
          created_at: string | null
          created_by: string | null
          currency_id: string | null
          entry_date: string
          entry_number: string
          exchange_rate: number | null
          expense_reference: string | null
          grand_total: number | null
          id: string
          notes: string | null
          paid_at: string | null
          paid_by: string | null
          payment_method: string
          status: string | null
          subtotal: number | null
          total_vat: number | null
          treasury_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          bank_id?: string | null
          cost_center_id?: string | null
          created_at?: string | null
          created_by?: string | null
          currency_id?: string | null
          entry_date?: string
          entry_number: string
          exchange_rate?: number | null
          expense_reference?: string | null
          grand_total?: number | null
          id?: string
          notes?: string | null
          paid_at?: string | null
          paid_by?: string | null
          payment_method: string
          status?: string | null
          subtotal?: number | null
          total_vat?: number | null
          treasury_id?: string | null
          updated_at?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          bank_id?: string | null
          cost_center_id?: string | null
          created_at?: string | null
          created_by?: string | null
          currency_id?: string | null
          entry_date?: string
          entry_number?: string
          exchange_rate?: number | null
          expense_reference?: string | null
          grand_total?: number | null
          id?: string
          notes?: string | null
          paid_at?: string | null
          paid_by?: string | null
          payment_method?: string
          status?: string | null
          subtotal?: number | null
          total_vat?: number | null
          treasury_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expense_entries_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_entries_cost_center_id_fkey"
            columns: ["cost_center_id"]
            isOneToOne: false
            referencedRelation: "cost_centers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_entries_currency_id_fkey"
            columns: ["currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_entries_treasury_id_fkey"
            columns: ["treasury_id"]
            isOneToOne: false
            referencedRelation: "treasuries"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_entry_lines: {
        Row: {
          created_at: string | null
          description: string | null
          expense_entry_id: string
          expense_type_id: string | null
          id: string
          line_number: number
          line_total: number | null
          quantity: number | null
          total: number | null
          unit_price: number | null
          vat_amount: number | null
          vat_percent: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          expense_entry_id: string
          expense_type_id?: string | null
          id?: string
          line_number: number
          line_total?: number | null
          quantity?: number | null
          total?: number | null
          unit_price?: number | null
          vat_amount?: number | null
          vat_percent?: number | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          expense_entry_id?: string
          expense_type_id?: string | null
          id?: string
          line_number?: number
          line_total?: number | null
          quantity?: number | null
          total?: number | null
          unit_price?: number | null
          vat_amount?: number | null
          vat_percent?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "expense_entry_lines_expense_entry_id_fkey"
            columns: ["expense_entry_id"]
            isOneToOne: false
            referencedRelation: "expense_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_entry_lines_expense_type_id_fkey"
            columns: ["expense_type_id"]
            isOneToOne: false
            referencedRelation: "expense_types"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_requests: {
        Row: {
          amount: number
          approved_at: string | null
          approved_by: string | null
          bank_id: string | null
          base_currency_amount: number | null
          classified_at: string | null
          classified_by: string | null
          cost_center_id: string | null
          created_at: string | null
          currency_id: string | null
          description: string
          employee_request_id: string | null
          exchange_rate: number | null
          expense_type_id: string | null
          id: string
          is_asset: boolean | null
          net_total: number | null
          notes: string | null
          paid_at: string | null
          paid_by: string | null
          payment_method: string | null
          purchase_item_id: string | null
          quantity: number | null
          request_date: string | null
          request_number: string
          requester_id: string
          status: string | null
          tax_percent: number | null
          ticket_id: string | null
          treasury_id: string | null
          unit_price: number | null
          uom_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          approved_at?: string | null
          approved_by?: string | null
          bank_id?: string | null
          base_currency_amount?: number | null
          classified_at?: string | null
          classified_by?: string | null
          cost_center_id?: string | null
          created_at?: string | null
          currency_id?: string | null
          description: string
          employee_request_id?: string | null
          exchange_rate?: number | null
          expense_type_id?: string | null
          id?: string
          is_asset?: boolean | null
          net_total?: number | null
          notes?: string | null
          paid_at?: string | null
          paid_by?: string | null
          payment_method?: string | null
          purchase_item_id?: string | null
          quantity?: number | null
          request_date?: string | null
          request_number: string
          requester_id: string
          status?: string | null
          tax_percent?: number | null
          ticket_id?: string | null
          treasury_id?: string | null
          unit_price?: number | null
          uom_id?: string | null
          updated_at?: string | null
        }
        Update: {
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          bank_id?: string | null
          base_currency_amount?: number | null
          classified_at?: string | null
          classified_by?: string | null
          cost_center_id?: string | null
          created_at?: string | null
          currency_id?: string | null
          description?: string
          employee_request_id?: string | null
          exchange_rate?: number | null
          expense_type_id?: string | null
          id?: string
          is_asset?: boolean | null
          net_total?: number | null
          notes?: string | null
          paid_at?: string | null
          paid_by?: string | null
          payment_method?: string | null
          purchase_item_id?: string | null
          quantity?: number | null
          request_date?: string | null
          request_number?: string
          requester_id?: string
          status?: string | null
          tax_percent?: number | null
          ticket_id?: string | null
          treasury_id?: string | null
          unit_price?: number | null
          uom_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expense_requests_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_requests_cost_center_id_fkey"
            columns: ["cost_center_id"]
            isOneToOne: false
            referencedRelation: "cost_centers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_requests_currency_id_fkey"
            columns: ["currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_requests_employee_request_id_fkey"
            columns: ["employee_request_id"]
            isOneToOne: false
            referencedRelation: "employee_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_requests_expense_type_id_fkey"
            columns: ["expense_type_id"]
            isOneToOne: false
            referencedRelation: "expense_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_requests_purchase_item_id_fkey"
            columns: ["purchase_item_id"]
            isOneToOne: false
            referencedRelation: "purchase_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_requests_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_requests_treasury_id_fkey"
            columns: ["treasury_id"]
            isOneToOne: false
            referencedRelation: "treasuries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_requests_uom_id_fkey"
            columns: ["uom_id"]
            isOneToOne: false
            referencedRelation: "uom"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_requests_archived: {
        Row: {
          amount: number | null
          approved_at: string | null
          approved_by: string | null
          archive_reason: string | null
          archived_at: string
          archived_by: string | null
          bank_id: string | null
          base_currency_amount: number | null
          classified_at: string | null
          classified_by: string | null
          cost_center_id: string | null
          currency_id: string | null
          description: string | null
          employee_request_id: string | null
          exchange_rate: number | null
          expense_type_id: string | null
          id: string
          is_asset: boolean | null
          net_total: number | null
          notes: string | null
          original_created_at: string | null
          original_id: string
          original_updated_at: string | null
          paid_at: string | null
          paid_by: string | null
          payment_method: string | null
          purchase_item_id: string | null
          quantity: number | null
          request_date: string | null
          request_number: string
          requester_id: string | null
          status: string | null
          tax_percent: number | null
          ticket_id: string | null
          treasury_id: string | null
          unit_price: number | null
          uom_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          approved_at?: string | null
          approved_by?: string | null
          archive_reason?: string | null
          archived_at?: string
          archived_by?: string | null
          bank_id?: string | null
          base_currency_amount?: number | null
          classified_at?: string | null
          classified_by?: string | null
          cost_center_id?: string | null
          currency_id?: string | null
          description?: string | null
          employee_request_id?: string | null
          exchange_rate?: number | null
          expense_type_id?: string | null
          id?: string
          is_asset?: boolean | null
          net_total?: number | null
          notes?: string | null
          original_created_at?: string | null
          original_id: string
          original_updated_at?: string | null
          paid_at?: string | null
          paid_by?: string | null
          payment_method?: string | null
          purchase_item_id?: string | null
          quantity?: number | null
          request_date?: string | null
          request_number: string
          requester_id?: string | null
          status?: string | null
          tax_percent?: number | null
          ticket_id?: string | null
          treasury_id?: string | null
          unit_price?: number | null
          uom_id?: string | null
        }
        Update: {
          amount?: number | null
          approved_at?: string | null
          approved_by?: string | null
          archive_reason?: string | null
          archived_at?: string
          archived_by?: string | null
          bank_id?: string | null
          base_currency_amount?: number | null
          classified_at?: string | null
          classified_by?: string | null
          cost_center_id?: string | null
          currency_id?: string | null
          description?: string | null
          employee_request_id?: string | null
          exchange_rate?: number | null
          expense_type_id?: string | null
          id?: string
          is_asset?: boolean | null
          net_total?: number | null
          notes?: string | null
          original_created_at?: string | null
          original_id?: string
          original_updated_at?: string | null
          paid_at?: string | null
          paid_by?: string | null
          payment_method?: string | null
          purchase_item_id?: string | null
          quantity?: number | null
          request_date?: string | null
          request_number?: string
          requester_id?: string | null
          status?: string | null
          tax_percent?: number | null
          ticket_id?: string | null
          treasury_id?: string | null
          unit_price?: number | null
          uom_id?: string | null
        }
        Relationships: []
      }
      expense_types: {
        Row: {
          category_id: string | null
          created_at: string | null
          default_account_code: string | null
          expense_code: string
          expense_name: string
          expense_name_ar: string | null
          id: string
          is_active: boolean | null
          is_asset: boolean | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string | null
          default_account_code?: string | null
          expense_code: string
          expense_name: string
          expense_name_ar?: string | null
          id?: string
          is_active?: boolean | null
          is_asset?: boolean | null
          updated_at?: string | null
        }
        Update: {
          category_id?: string | null
          created_at?: string | null
          default_account_code?: string | null
          expense_code?: string
          expense_name?: string
          expense_name_ar?: string | null
          id?: string
          is_active?: boolean | null
          is_asset?: boolean | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expense_types_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "expense_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      external_db_connections: {
        Row: {
          anon_key: string
          created_at: string
          id: string
          name: string
          updated_at: string
          url: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          anon_key: string
          created_at?: string
          id?: string
          name: string
          updated_at?: string
          url: string
          user_id: string
        }
        Update: {
          anon_key?: string
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
          url?: string
          user_id?: string
        }
        Relationships: []
      }
      external_migration_log: {
        Row: {
          connection_name: string | null
          connection_url: string
          created_at: string
          id: string
          last_data_sync_at: string | null
          last_migration_file: string | null
          last_migration_run_at: string | null
          migration_files_applied: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          connection_name?: string | null
          connection_url: string
          created_at?: string
          id?: string
          last_data_sync_at?: string | null
          last_migration_file?: string | null
          last_migration_run_at?: string | null
          migration_files_applied?: Json | null
          updated_at?: string
        }
        Update: {
          connection_name?: string | null
          connection_url?: string
          created_at?: string
          id?: string
          last_data_sync_at?: string | null
          last_migration_file?: string | null
          last_migration_run_at?: string | null
          migration_files_applied?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      generated_tables: {
        Row: {
          columns: NonNullable<Json>
          created_at: string
          id: string
          status: string | null
          table_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          columns: NonNullable<Json>
          created_at?: string
          id?: string
          status?: string | null
          table_name: string
          updated_at?: string
        }
        Update: {
          columns?: NonNullable<Json>
          created_at?: string
          id?: string
          status?: string | null
          table_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      hierarchy_assignments: {
        Row: {
          created_at: string
          department_id: string
          employee_id: string
          id: string
          job_position_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department_id: string
          employee_id: string
          id?: string
          job_position_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          department_id?: string
          employee_id?: string
          id?: string
          job_position_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hierarchy_assignments_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hierarchy_assignments_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hierarchy_assignments_job_position_id_fkey"
            columns: ["job_position_id"]
            isOneToOne: false
            referencedRelation: "job_positions"
            referencedColumns: ["id"]
          },
        ]
      }
      holiday_attendance_types: {
        Row: {
          attendance_type_id: string
          created_at: string
          holiday_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          attendance_type_id: string
          created_at?: string
          holiday_id: string
          id?: string
        }
        Update: {
          attendance_type_id?: string
          created_at?: string
          holiday_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "holiday_attendance_types_attendance_type_id_fkey"
            columns: ["attendance_type_id"]
            isOneToOne: false
            referencedRelation: "attendance_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "holiday_attendance_types_holiday_id_fkey"
            columns: ["holiday_id"]
            isOneToOne: false
            referencedRelation: "official_holidays"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_manager_business_units: {
        Row: {
          business_unit_id: string
          created_at: string
          hr_manager_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          business_unit_id: string
          created_at?: string
          hr_manager_id: string
          id?: string
        }
        Update: {
          business_unit_id?: string
          created_at?: string
          hr_manager_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_manager_business_units_business_unit_id_fkey"
            columns: ["business_unit_id"]
            isOneToOne: false
            referencedRelation: "business_units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hr_manager_business_units_hr_manager_id_fkey"
            columns: ["hr_manager_id"]
            isOneToOne: false
            referencedRelation: "hr_managers"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_managers: {
        Row: {
          admin_order: number
          created_at: string | null
          id: string
          is_active: boolean
          region: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_order?: number
          created_at?: string | null
          id?: string
          is_active?: boolean
          region?: string | null
          user_id: string
        }
        Update: {
          admin_order?: number
          created_at?: string | null
          id?: string
          is_active?: boolean
          region?: string | null
          user_id?: string
        }
        Relationships: []
      }
      hyberpaystatement: {
        Row: {
          accountcountry: string | null
          accountholder: string | null
          accountnumberlast4: string | null
          acquirerresponse: string | null
          action: string | null
          authorizationresponse_stan: string | null
          avsresult: string | null
          bankcode: string | null
          bin: string | null
          brand: string | null
          bulkid: string | null
          cardholderinitiatedtransactionid: string | null
          channelid: string | null
          channelname: string | null
          clearinginstitutename: string | null
          connectordataid: string | null
          connectorid: string | null
          connectortxid1: string | null
          connectortxid2: string | null
          created_at: string
          credit: string | null
          currency: string | null
          customercountry: string | null
          customername: string | null
          debit: string | null
          email: string | null
          extendeddescription: string | null
          external_system_link: string | null
          id: string
          invoiceid: string | null
          ip: string | null
          merchantcategorycode: string | null
          mobile: string | null
          mode: string | null
          paymentmethod: string | null
          paymenttype: string | null
          reasoncode: string | null
          reconciliationid: string | null
          request_date: string | null
          requesttimestamp: string | null
          response_acquirercode: string | null
          response_acquirermessage: string | null
          result: string | null
          returncode: string | null
          riskfrauddescription: string | null
          riskfraudstatuscode: string | null
          riskorderid: string | null
          riskreport: string | null
          riskrulecategory: string | null
          riskscore: string | null
          shopperid: string | null
          shortid: string | null
          source: string | null
          statuscode: string | null
          transaction_acquirer_settlementdate: string | null
          transaction_authorizationcode: string | null
          transaction_receipt: string | null
          transactionid: string | null
          transactionid_2: string | null
          uniqueid: string | null
          updated_at: string
          usage: string | null
        }
        ComputedFields: never
        Insert: {
          accountcountry?: string | null
          accountholder?: string | null
          accountnumberlast4?: string | null
          acquirerresponse?: string | null
          action?: string | null
          authorizationresponse_stan?: string | null
          avsresult?: string | null
          bankcode?: string | null
          bin?: string | null
          brand?: string | null
          bulkid?: string | null
          cardholderinitiatedtransactionid?: string | null
          channelid?: string | null
          channelname?: string | null
          clearinginstitutename?: string | null
          connectordataid?: string | null
          connectorid?: string | null
          connectortxid1?: string | null
          connectortxid2?: string | null
          created_at?: string
          credit?: string | null
          currency?: string | null
          customercountry?: string | null
          customername?: string | null
          debit?: string | null
          email?: string | null
          extendeddescription?: string | null
          external_system_link?: string | null
          id?: string
          invoiceid?: string | null
          ip?: string | null
          merchantcategorycode?: string | null
          mobile?: string | null
          mode?: string | null
          paymentmethod?: string | null
          paymenttype?: string | null
          reasoncode?: string | null
          reconciliationid?: string | null
          request_date?: string | null
          requesttimestamp?: string | null
          response_acquirercode?: string | null
          response_acquirermessage?: string | null
          result?: string | null
          returncode?: string | null
          riskfrauddescription?: string | null
          riskfraudstatuscode?: string | null
          riskorderid?: string | null
          riskreport?: string | null
          riskrulecategory?: string | null
          riskscore?: string | null
          shopperid?: string | null
          shortid?: string | null
          source?: string | null
          statuscode?: string | null
          transaction_acquirer_settlementdate?: string | null
          transaction_authorizationcode?: string | null
          transaction_receipt?: string | null
          transactionid?: string | null
          transactionid_2?: string | null
          uniqueid?: string | null
          updated_at?: string
          usage?: string | null
        }
        Update: {
          accountcountry?: string | null
          accountholder?: string | null
          accountnumberlast4?: string | null
          acquirerresponse?: string | null
          action?: string | null
          authorizationresponse_stan?: string | null
          avsresult?: string | null
          bankcode?: string | null
          bin?: string | null
          brand?: string | null
          bulkid?: string | null
          cardholderinitiatedtransactionid?: string | null
          channelid?: string | null
          channelname?: string | null
          clearinginstitutename?: string | null
          connectordataid?: string | null
          connectorid?: string | null
          connectortxid1?: string | null
          connectortxid2?: string | null
          created_at?: string
          credit?: string | null
          currency?: string | null
          customercountry?: string | null
          customername?: string | null
          debit?: string | null
          email?: string | null
          extendeddescription?: string | null
          external_system_link?: string | null
          id?: string
          invoiceid?: string | null
          ip?: string | null
          merchantcategorycode?: string | null
          mobile?: string | null
          mode?: string | null
          paymentmethod?: string | null
          paymenttype?: string | null
          reasoncode?: string | null
          reconciliationid?: string | null
          request_date?: string | null
          requesttimestamp?: string | null
          response_acquirercode?: string | null
          response_acquirermessage?: string | null
          result?: string | null
          returncode?: string | null
          riskfrauddescription?: string | null
          riskfraudstatuscode?: string | null
          riskorderid?: string | null
          riskreport?: string | null
          riskrulecategory?: string | null
          riskscore?: string | null
          shopperid?: string | null
          shortid?: string | null
          source?: string | null
          statuscode?: string | null
          transaction_acquirer_settlementdate?: string | null
          transaction_authorizationcode?: string | null
          transaction_receipt?: string | null
          transactionid?: string | null
          transactionid_2?: string | null
          uniqueid?: string | null
          updated_at?: string
          usage?: string | null
        }
        Relationships: []
      }
      i20279_h2: {
        Row: {
          rowref: string | null
          src: string | null
          val: string | null
        }
        ComputedFields: never
        Insert: {
          rowref?: string | null
          src?: string | null
          val?: string | null
        }
        Update: {
          rowref?: string | null
          src?: string | null
          val?: string | null
        }
        Relationships: []
      }
      i20279_t: {
        Row: {
          a: string | null
        }
        ComputedFields: never
        Insert: {
          a?: string | null
        }
        Update: {
          a?: string | null
        }
        Relationships: []
      }
      i20394_m1: {
        Row: {
          rowref: string | null
          src: string | null
          val: string | null
        }
        ComputedFields: never
        Insert: {
          rowref?: string | null
          src?: string | null
          val?: string | null
        }
        Update: {
          rowref?: string | null
          src?: string | null
          val?: string | null
        }
        Relationships: []
      }
      i21387_q: {
        Row: {
          id: number | null
          tag: string | null
          ts: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number | null
          tag?: string | null
          ts?: string | null
        }
        Update: {
          id?: number | null
          tag?: string | null
          ts?: string | null
        }
        Relationships: []
      }
      i21622_q: {
        Row: {
          id: number | null
          tag: string | null
          ts: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number | null
          tag?: string | null
          ts?: string | null
        }
        Update: {
          id?: number | null
          tag?: string | null
          ts?: string | null
        }
        Relationships: []
      }
      integration_access: {
        Row: {
          created_at: string
          enabled: boolean
          id: string
          integration_id: string
          target_id: string
          target_label: string | null
          target_type: Database["public"]["Enums"]["integration_access_target"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          id?: string
          integration_id: string
          target_id: string
          target_label?: string | null
          target_type: Database["public"]["Enums"]["integration_access_target"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          id?: string
          integration_id?: string
          target_id?: string
          target_label?: string | null
          target_type?: Database["public"]["Enums"]["integration_access_target"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "integration_access_integration_id_fkey"
            columns: ["integration_id"]
            isOneToOne: false
            referencedRelation: "integrations"
            referencedColumns: ["id"]
          },
        ]
      }
      integration_activity: {
        Row: {
          action: string
          app_name: string
          created_at: string
          id: string
          integration_id: string | null
          metadata: Json | null
          status: string
        }
        ComputedFields: never
        Insert: {
          action: string
          app_name: string
          created_at?: string
          id?: string
          integration_id?: string | null
          metadata?: Json | null
          status?: string
        }
        Update: {
          action?: string
          app_name?: string
          created_at?: string
          id?: string
          integration_id?: string | null
          metadata?: Json | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "integration_activity_integration_id_fkey"
            columns: ["integration_id"]
            isOneToOne: false
            referencedRelation: "integrations"
            referencedColumns: ["id"]
          },
        ]
      }
      integrations: {
        Row: {
          access_label: string
          access_summary: string | null
          app_key: string | null
          connected_at: string
          created_at: string
          daily_requests: number
          description: string | null
          error_message: string | null
          expires_at: string | null
          health: string
          icon_url: string | null
          id: string
          is_favorite: boolean
          last_error_at: string | null
          last_sync_at: string | null
          latency_ms: number
          monthly_quota: number | null
          monthly_requests: number
          name: string
          scopes: string[]
          start_date: string | null
          status: Database["public"]["Enums"]["integration_status"]
          success_rate: number
          type: Database["public"]["Enums"]["integration_type"]
          updated_at: string
          usage_history: number[]
          warning_message: string | null
        }
        ComputedFields: never
        Insert: {
          access_label?: string
          access_summary?: string | null
          app_key?: string | null
          connected_at?: string
          created_at?: string
          daily_requests?: number
          description?: string | null
          error_message?: string | null
          expires_at?: string | null
          health?: string
          icon_url?: string | null
          id?: string
          is_favorite?: boolean
          last_error_at?: string | null
          last_sync_at?: string | null
          latency_ms?: number
          monthly_quota?: number | null
          monthly_requests?: number
          name: string
          scopes?: string[]
          start_date?: string | null
          status?: Database["public"]["Enums"]["integration_status"]
          success_rate?: number
          type?: Database["public"]["Enums"]["integration_type"]
          updated_at?: string
          usage_history?: number[]
          warning_message?: string | null
        }
        Update: {
          access_label?: string
          access_summary?: string | null
          app_key?: string | null
          connected_at?: string
          created_at?: string
          daily_requests?: number
          description?: string | null
          error_message?: string | null
          expires_at?: string | null
          health?: string
          icon_url?: string | null
          id?: string
          is_favorite?: boolean
          last_error_at?: string | null
          last_sync_at?: string | null
          latency_ms?: number
          monthly_quota?: number | null
          monthly_requests?: number
          name?: string
          scopes?: string[]
          start_date?: string | null
          status?: Database["public"]["Enums"]["integration_status"]
          success_rate?: number
          type?: Database["public"]["Enums"]["integration_type"]
          updated_at?: string
          usage_history?: number[]
          warning_message?: string | null
        }
        Relationships: []
      }
      internal_conversation_participants: {
        Row: {
          conversation_id: string
          created_at: string
          id: string
          last_read_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          created_at?: string
          id?: string
          last_read_at?: string | null
          user_id: string
        }
        Update: {
          conversation_id?: string
          created_at?: string
          id?: string
          last_read_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "internal_conversation_participants_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "internal_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      internal_conversations: {
        Row: {
          conversation_name: string | null
          created_at: string
          created_by: string
          group_id: string | null
          id: string
          is_group: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          conversation_name?: string | null
          created_at?: string
          created_by: string
          group_id?: string | null
          id?: string
          is_group?: boolean
          updated_at?: string
        }
        Update: {
          conversation_name?: string | null
          created_at?: string
          created_by?: string
          group_id?: string | null
          id?: string
          is_group?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "internal_conversations_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "user_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      internal_messages: {
        Row: {
          conversation_id: string
          created_at: string
          id: string
          is_read: boolean
          media_type: string | null
          media_url: string | null
          message_text: string | null
          sender_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          created_at?: string
          id?: string
          is_read?: boolean
          media_type?: string | null
          media_url?: string | null
          message_text?: string | null
          sender_id: string
          updated_at?: string
        }
        Update: {
          conversation_id?: string
          created_at?: string
          id?: string
          is_read?: boolean
          media_type?: string | null
          media_url?: string | null
          message_text?: string | null
          sender_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "internal_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "internal_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      job_positions: {
        Row: {
          created_at: string
          department_id: string | null
          id: string
          is_active: boolean
          position_level: number | null
          position_name: string
          position_name_ar: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department_id?: string | null
          id?: string
          is_active?: boolean
          position_level?: number | null
          position_name: string
          position_name_ar?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          department_id?: string | null
          id?: string
          is_active?: boolean
          position_level?: number | null
          position_name?: string
          position_name_ar?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_positions_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      kb_articles: {
        Row: {
          category_id: string | null
          content: string
          content_ar: string | null
          created_at: string | null
          created_by: string | null
          id: string
          is_published: boolean | null
          tags: string[] | null
          title: string
          title_ar: string | null
          updated_at: string | null
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          content: string
          content_ar?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_published?: boolean | null
          tags?: string[] | null
          title: string
          title_ar?: string | null
          updated_at?: string | null
          view_count?: number | null
        }
        Update: {
          category_id?: string | null
          content?: string
          content_ar?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_published?: boolean | null
          tags?: string[] | null
          title?: string
          title_ar?: string | null
          updated_at?: string | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "kb_articles_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "kb_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      kb_categories: {
        Row: {
          category_name: string
          category_name_ar: string | null
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category_name: string
          category_name_ar?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          category_name?: string
          category_name_ar?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      koon_backfill_items: {
        Row: {
          attempt_count: number
          endpoint: string
          id: string
          locked_at: string | null
          payload: NonNullable<Json>
          phase: number
          processed_at: string | null
          record_key: string
          response_message: string | null
          response_status: number | null
          run_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          endpoint: string
          id?: string
          locked_at?: string | null
          payload: NonNullable<Json>
          phase: number
          processed_at?: string | null
          record_key: string
          response_message?: string | null
          response_status?: number | null
          run_id: string
          status?: string
        }
        Update: {
          attempt_count?: number
          endpoint?: string
          id?: string
          locked_at?: string | null
          payload?: NonNullable<Json>
          phase?: number
          processed_at?: string | null
          record_key?: string
          response_message?: string | null
          response_status?: number | null
          run_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "koon_backfill_items_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "koon_backfill_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      koon_backfill_runs: {
        Row: {
          completed_at: string | null
          created_at: string
          created_by: string | null
          current_endpoint: string | null
          current_phase: number
          error_message: string | null
          failed_items: number
          from_date_int: number
          id: string
          processed_items: number
          skipped_counts: NonNullable<Json>
          skipped_items: number
          started_at: string | null
          status: string
          successful_items: number
          to_date_int: number
          total_items: number
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          current_endpoint?: string | null
          current_phase?: number
          error_message?: string | null
          failed_items?: number
          from_date_int: number
          id?: string
          processed_items?: number
          skipped_counts?: NonNullable<Json>
          skipped_items?: number
          started_at?: string | null
          status?: string
          successful_items?: number
          to_date_int: number
          total_items?: number
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          current_endpoint?: string | null
          current_phase?: number
          error_message?: string | null
          failed_items?: number
          from_date_int?: number
          id?: string
          processed_items?: number
          skipped_counts?: NonNullable<Json>
          skipped_items?: number
          started_at?: string | null
          status?: string
          successful_items?: number
          to_date_int?: number
          total_items?: number
        }
        Relationships: []
      }
      koon_settings: {
        Row: {
          api_key: string | null
          environment: string
          id: boolean
          production_api_key: string | null
          test_api_key: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          api_key?: string | null
          environment?: string
          id?: boolean
          production_api_key?: string | null
          test_api_key?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          api_key?: string | null
          environment?: string
          id?: boolean
          production_api_key?: string | null
          test_api_key?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      login_history: {
        Row: {
          created_at: string
          device_info: Json | null
          device_name: string | null
          id: string
          ip_address: string | null
          is_active: boolean | null
          login_at: string
          logout_at: string | null
          session_duration_minutes: number | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_info?: Json | null
          device_name?: string | null
          id?: string
          ip_address?: string | null
          is_active?: boolean | null
          login_at?: string
          logout_at?: string | null
          session_duration_minutes?: number | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          device_info?: Json | null
          device_name?: string | null
          id?: string
          ip_address?: string | null
          is_active?: boolean | null
          login_at?: string
          logout_at?: string | null
          session_duration_minutes?: number | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ludo_training: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          image_path: string
          notes: string | null
          product_sku: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          image_path: string
          notes?: string | null
          product_sku: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          image_path?: string
          notes?: string | null
          product_sku?: string
          updated_at?: string
        }
        Relationships: []
      }
      ludo_transactions: {
        Row: {
          amount: number
          created_at: string
          id: string
          image_path: string | null
          order_number: string
          player_id: string | null
          product_sku: string
          shift_session_id: string
          transaction_date: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          image_path?: string | null
          order_number: string
          player_id?: string | null
          product_sku: string
          shift_session_id: string
          transaction_date: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          image_path?: string | null
          order_number?: string
          player_id?: string | null
          product_sku?: string
          shift_session_id?: string
          transaction_date?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ludo_transactions_shift_session_id_fkey"
            columns: ["shift_session_id"]
            isOneToOne: false
            referencedRelation: "shift_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      mail_types: {
        Row: {
          created_at: string
          id: string
          imap_host: string
          imap_port: number
          imap_secure: boolean
          is_active: boolean
          smtp_host: string
          smtp_port: number
          smtp_secure: boolean
          type_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          imap_host: string
          imap_port?: number
          imap_secure?: boolean
          is_active?: boolean
          smtp_host: string
          smtp_port?: number
          smtp_secure?: boolean
          type_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          imap_host?: string
          imap_port?: number
          imap_secure?: boolean
          is_active?: boolean
          smtp_host?: string
          smtp_port?: number
          smtp_secure?: boolean
          type_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      manual_sales_order_lines: {
        Row: {
          brand_code: string | null
          brand_id: string | null
          brand_name: string | null
          coins_number: number
          cost_price: number
          created_at: string
          id: string
          line_number: number
          order_id: string
          product_id: string | null
          product_name: string | null
          profit: number
          qty: number
          total: number
          total_cost: number
          unit_price: number
          updated_at: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          brand_code?: string | null
          brand_id?: string | null
          brand_name?: string | null
          coins_number?: number
          cost_price?: number
          created_at?: string
          id?: string
          line_number: number
          order_id: string
          product_id?: string | null
          product_name?: string | null
          profit?: number
          qty?: number
          total?: number
          total_cost?: number
          unit_price?: number
          updated_at?: string
          vendor?: string | null
        }
        Update: {
          brand_code?: string | null
          brand_id?: string | null
          brand_name?: string | null
          coins_number?: number
          cost_price?: number
          created_at?: string
          id?: string
          line_number?: number
          order_id?: string
          product_id?: string | null
          product_name?: string | null
          profit?: number
          qty?: number
          total?: number
          total_cost?: number
          unit_price?: number
          updated_at?: string
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "manual_sales_order_lines_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "manual_sales_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      manual_sales_orders: {
        Row: {
          company: string | null
          confirmed_at: string | null
          created_at: string
          created_by: string | null
          created_by_name: string | null
          customer_name: string | null
          customer_phone: string | null
          id: string
          notes: string | null
          order_date: string
          order_number: string
          payment_method: string | null
          sales_person: string | null
          sales_reference: string | null
          status: string
          total_amount: number
          total_coins: number
          total_cost: number
          total_profit: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          confirmed_at?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          id?: string
          notes?: string | null
          order_date?: string
          order_number: string
          payment_method?: string | null
          sales_person?: string | null
          sales_reference?: string | null
          status?: string
          total_amount?: number
          total_coins?: number
          total_cost?: number
          total_profit?: number
          updated_at?: string
        }
        Update: {
          company?: string | null
          confirmed_at?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          id?: string
          notes?: string | null
          order_date?: string
          order_number?: string
          payment_method?: string | null
          sales_person?: string | null
          sales_reference?: string | null
          status?: string
          total_amount?: number
          total_coins?: number
          total_cost?: number
          total_profit?: number
          updated_at?: string
        }
        Relationships: []
      }
      medical_insurance_plans: {
        Row: {
          coverage_type: string | null
          created_at: string
          description: string | null
          employee_contribution: number | null
          employer_contribution: number | null
          id: string
          includes_family: boolean | null
          is_active: boolean
          max_coverage_amount: number | null
          plan_name: string
          plan_name_ar: string | null
          provider: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          coverage_type?: string | null
          created_at?: string
          description?: string | null
          employee_contribution?: number | null
          employer_contribution?: number | null
          id?: string
          includes_family?: boolean | null
          is_active?: boolean
          max_coverage_amount?: number | null
          plan_name: string
          plan_name_ar?: string | null
          provider?: string | null
          updated_at?: string
        }
        Update: {
          coverage_type?: string | null
          created_at?: string
          description?: string | null
          employee_contribution?: number | null
          employer_contribution?: number | null
          id?: string
          includes_family?: boolean | null
          is_active?: boolean
          max_coverage_amount?: number | null
          plan_name?: string
          plan_name_ar?: string | null
          provider?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      menu_customizations: {
        Row: {
          created_at: string
          hidden: boolean
          icon: string | null
          id: string
          key: string
          kind: string
          name_ar: string | null
          name_en: string | null
          parent_group: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          hidden?: boolean
          icon?: string | null
          id?: string
          key: string
          kind: string
          name_ar?: string | null
          name_en?: string | null
          parent_group?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          hidden?: boolean
          icon?: string | null
          id?: string
          key?: string
          kind?: string
          name_ar?: string | null
          name_en?: string | null
          parent_group?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      migration_jobs: {
        Row: {
          cancel_requested: boolean | null
          completed_at: string | null
          completed_tables: Json | null
          created_at: string
          current_table: string | null
          current_table_index: number | null
          current_table_processed: number | null
          current_table_total: number | null
          destination_config: Json | null
          error_message: string | null
          failed_tables: Json | null
          id: string
          is_paused: boolean
          pause_requested: boolean
          processed_rows: number | null
          progress_percent: number | null
          started_at: string | null
          status: string
          tables_config: Json | null
          total_rows: number | null
          total_tables: number | null
          updated_at: string
          user_email: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_requested?: boolean | null
          completed_at?: string | null
          completed_tables?: Json | null
          created_at?: string
          current_table?: string | null
          current_table_index?: number | null
          current_table_processed?: number | null
          current_table_total?: number | null
          destination_config?: Json | null
          error_message?: string | null
          failed_tables?: Json | null
          id?: string
          is_paused?: boolean
          pause_requested?: boolean
          processed_rows?: number | null
          progress_percent?: number | null
          started_at?: string | null
          status?: string
          tables_config?: Json | null
          total_rows?: number | null
          total_tables?: number | null
          updated_at?: string
          user_email?: string | null
          user_id: string
        }
        Update: {
          cancel_requested?: boolean | null
          completed_at?: string | null
          completed_tables?: Json | null
          created_at?: string
          current_table?: string | null
          current_table_index?: number | null
          current_table_processed?: number | null
          current_table_total?: number | null
          destination_config?: Json | null
          error_message?: string | null
          failed_tables?: Json | null
          id?: string
          is_paused?: boolean
          pause_requested?: boolean
          processed_rows?: number | null
          progress_percent?: number | null
          started_at?: string | null
          status?: string
          tables_config?: Json | null
          total_rows?: number | null
          total_tables?: number | null
          updated_at?: string
          user_email?: string | null
          user_id?: string
        }
        Relationships: []
      }
      notification_processes: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          process_key: string
          process_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          process_key: string
          process_name: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          process_key?: string
          process_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      notification_recipients: {
        Row: {
          created_at: string
          id: string
          is_enabled: boolean
          notes: string | null
          process_key: string
          recipient_email: string
          recipient_name: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_enabled?: boolean
          notes?: string | null
          process_key: string
          recipient_email: string
          recipient_name?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_enabled?: boolean
          notes?: string | null
          process_key?: string
          recipient_email?: string
          recipient_name?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notification_recipients_process_key_fkey"
            columns: ["process_key"]
            isOneToOne: false
            referencedRelation: "notification_processes"
            referencedColumns: ["process_key"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          email_id: string | null
          id: string
          is_read: boolean
          message: string
          parent_notification_id: string | null
          sender_id: string | null
          sender_name: string | null
          ticket_id: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_id?: string | null
          id?: string
          is_read?: boolean
          message: string
          parent_notification_id?: string | null
          sender_id?: string | null
          sender_name?: string | null
          ticket_id?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          email_id?: string | null
          id?: string
          is_read?: boolean
          message?: string
          parent_notification_id?: string | null
          sender_id?: string | null
          sender_name?: string | null
          ticket_id?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_email_id_fkey"
            columns: ["email_id"]
            isOneToOne: false
            referencedRelation: "emails"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_parent_notification_id_fkey"
            columns: ["parent_notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      odoo_api_config: {
        Row: {
          api_key: string
          api_key_test: string | null
          brand_api_url: string | null
          brand_api_url_test: string | null
          created_at: string
          customer_api_url: string
          customer_api_url_test: string | null
          id: string
          is_active: boolean
          is_production_mode: boolean
          payment_method_api_url: string | null
          payment_method_api_url_test: string | null
          product_api_url: string | null
          product_api_url_test: string | null
          purchase_order_api_url: string | null
          purchase_order_api_url_test: string | null
          sales_order_api_url: string | null
          sales_order_api_url_test: string | null
          supplier_api_url: string | null
          supplier_api_url_test: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          api_key: string
          api_key_test?: string | null
          brand_api_url?: string | null
          brand_api_url_test?: string | null
          created_at?: string
          customer_api_url: string
          customer_api_url_test?: string | null
          id?: string
          is_active?: boolean
          is_production_mode?: boolean
          payment_method_api_url?: string | null
          payment_method_api_url_test?: string | null
          product_api_url?: string | null
          product_api_url_test?: string | null
          purchase_order_api_url?: string | null
          purchase_order_api_url_test?: string | null
          sales_order_api_url?: string | null
          sales_order_api_url_test?: string | null
          supplier_api_url?: string | null
          supplier_api_url_test?: string | null
          updated_at?: string
        }
        Update: {
          api_key?: string
          api_key_test?: string | null
          brand_api_url?: string | null
          brand_api_url_test?: string | null
          created_at?: string
          customer_api_url?: string
          customer_api_url_test?: string | null
          id?: string
          is_active?: boolean
          is_production_mode?: boolean
          payment_method_api_url?: string | null
          payment_method_api_url_test?: string | null
          product_api_url?: string | null
          product_api_url_test?: string | null
          purchase_order_api_url?: string | null
          purchase_order_api_url_test?: string | null
          sales_order_api_url?: string | null
          sales_order_api_url_test?: string | null
          supplier_api_url?: string | null
          supplier_api_url_test?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      odoo_sync_run_details: {
        Row: {
          brand_name: string | null
          created_at: string
          customer_phone: string | null
          error_message: string | null
          id: string
          order_date: string | null
          order_error_message: string | null
          order_number: string
          order_sync_failed: boolean | null
          original_orders: string[] | null
          payment_brand: string | null
          payment_method: string | null
          product_names: string | null
          purchase_error_message: string | null
          purchase_sync_failed: boolean | null
          run_id: string
          sajel_payload: Json | null
          sajel_response: Json | null
          step_brand: string | null
          step_customer: string | null
          step_order: string | null
          step_product: string | null
          step_purchase: string | null
          sync_status: string
          total_amount: number | null
        }
        ComputedFields: never
        Insert: {
          brand_name?: string | null
          created_at?: string
          customer_phone?: string | null
          error_message?: string | null
          id?: string
          order_date?: string | null
          order_error_message?: string | null
          order_number: string
          order_sync_failed?: boolean | null
          original_orders?: string[] | null
          payment_brand?: string | null
          payment_method?: string | null
          product_names?: string | null
          purchase_error_message?: string | null
          purchase_sync_failed?: boolean | null
          run_id: string
          sajel_payload?: Json | null
          sajel_response?: Json | null
          step_brand?: string | null
          step_customer?: string | null
          step_order?: string | null
          step_product?: string | null
          step_purchase?: string | null
          sync_status: string
          total_amount?: number | null
        }
        Update: {
          brand_name?: string | null
          created_at?: string
          customer_phone?: string | null
          error_message?: string | null
          id?: string
          order_date?: string | null
          order_error_message?: string | null
          order_number?: string
          order_sync_failed?: boolean | null
          original_orders?: string[] | null
          payment_brand?: string | null
          payment_method?: string | null
          product_names?: string | null
          purchase_error_message?: string | null
          purchase_sync_failed?: boolean | null
          run_id?: string
          sajel_payload?: Json | null
          sajel_response?: Json | null
          step_brand?: string | null
          step_customer?: string | null
          step_order?: string | null
          step_product?: string | null
          step_purchase?: string | null
          sync_status?: string
          total_amount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "odoo_sync_run_details_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "odoo_sync_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      odoo_sync_runs: {
        Row: {
          created_at: string
          created_by: string | null
          end_time: string | null
          failed_orders: number
          from_date: string
          id: string
          run_date: string
          skipped_orders: number
          start_time: string
          status: string
          successful_orders: number
          to_date: string
          total_orders: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          end_time?: string | null
          failed_orders?: number
          from_date: string
          id?: string
          run_date?: string
          skipped_orders?: number
          start_time: string
          status?: string
          successful_orders?: number
          to_date: string
          total_orders?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          end_time?: string | null
          failed_orders?: number
          from_date?: string
          id?: string
          run_date?: string
          skipped_orders?: number
          start_time?: string
          status?: string
          successful_orders?: number
          to_date?: string
          total_orders?: number
          updated_at?: string
        }
        Relationships: []
      }
      official_holidays: {
        Row: {
          country: string | null
          created_at: string
          description: string | null
          holiday_date: string
          holiday_name: string
          holiday_name_ar: string | null
          id: string
          is_recurring: boolean
          religion: string | null
          updated_at: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          description?: string | null
          holiday_date: string
          holiday_name: string
          holiday_name_ar?: string | null
          id?: string
          is_recurring?: boolean
          religion?: string | null
          updated_at?: string
          year?: number | null
        }
        Update: {
          country?: string | null
          created_at?: string
          description?: string | null
          holiday_date?: string
          holiday_name?: string
          holiday_name_ar?: string | null
          id?: string
          is_recurring?: boolean
          religion?: string | null
          updated_at?: string
          year?: number | null
        }
        Relationships: []
      }
      order_payment: {
        Row: {
          bank_transaction_id: string | null
          cardnumber: string | null
          create_at: string | null
          created_at: string
          created_at_int: number | null
          id: string
          ordernumber: string | null
          payment_location: string | null
          paymentamount: number | null
          paymentbrand: string | null
          paymentmethod: string | null
          paymentreference: string | null
          paymentrefrence: string | null
          redemption_ip: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_transaction_id?: string | null
          cardnumber?: string | null
          create_at?: string | null
          created_at?: string
          created_at_int?: number | null
          id?: string
          ordernumber?: string | null
          payment_location?: string | null
          paymentamount?: number | null
          paymentbrand?: string | null
          paymentmethod?: string | null
          paymentreference?: string | null
          paymentrefrence?: string | null
          redemption_ip?: string | null
          updated_at?: string
        }
        Update: {
          bank_transaction_id?: string | null
          cardnumber?: string | null
          create_at?: string | null
          created_at?: string
          created_at_int?: number | null
          id?: string
          ordernumber?: string | null
          payment_location?: string | null
          paymentamount?: number | null
          paymentbrand?: string | null
          paymentmethod?: string | null
          paymentreference?: string | null
          paymentrefrence?: string | null
          redemption_ip?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      ordertotals: {
        Row: {
          bank_fee: number | null
          created_at: string
          id: string
          order_date: string | null
          order_date_int: number | null
          order_number: string
          payment_brand: string | null
          payment_method: string | null
          payment_type: string | null
          total: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_fee?: number | null
          created_at?: string
          id?: string
          order_date?: string | null
          order_date_int?: number | null
          order_number: string
          payment_brand?: string | null
          payment_method?: string | null
          payment_type?: string | null
          total?: number | null
          updated_at?: string
        }
        Update: {
          bank_fee?: number | null
          created_at?: string
          id?: string
          order_date?: string | null
          order_date_int?: number | null
          order_number?: string
          payment_brand?: string | null
          payment_method?: string | null
          payment_type?: string | null
          total?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      overtime_recovery_allocations: {
        Row: {
          approved_at: string
          approved_by: string
          employee_id: string
          id: string
          minutes: number
          source_timesheet_id: string
          timesheet_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string
          approved_by: string
          employee_id: string
          id?: string
          minutes: number
          source_timesheet_id: string
          timesheet_id: string
        }
        Update: {
          approved_at?: string
          approved_by?: string
          employee_id?: string
          id?: string
          minutes?: number
          source_timesheet_id?: string
          timesheet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "overtime_recovery_allocations_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "overtime_recovery_allocations_source_timesheet_id_fkey"
            columns: ["source_timesheet_id"]
            isOneToOne: false
            referencedRelation: "timesheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "overtime_recovery_allocations_timesheet_id_fkey"
            columns: ["timesheet_id"]
            isOneToOne: false
            referencedRelation: "timesheets"
            referencedColumns: ["id"]
          },
        ]
      }
      password_access_logs: {
        Row: {
          access_type: string
          accessed_record_id: string | null
          accessed_table: string
          created_at: string
          id: string
          ip_address: string | null
          user_agent: string | null
          user_email: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_type?: string
          accessed_record_id?: string | null
          accessed_table: string
          created_at?: string
          id?: string
          ip_address?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_id: string
        }
        Update: {
          access_type?: string
          accessed_record_id?: string | null
          accessed_table?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string
        }
        Relationships: []
      }
      payment_methods: {
        Row: {
          bank_fee_expense_type: string | null
          bank_id: string | null
          created_at: string
          fixed_value: number
          gateway_fee: number
          id: string
          is_active: boolean
          payment_method: string
          payment_type: string | null
          suffix_for_payment_brand: string | null
          updated_at: string
          vat_fee: number
        }
        ComputedFields: never
        Insert: {
          bank_fee_expense_type?: string | null
          bank_id?: string | null
          created_at?: string
          fixed_value?: number
          gateway_fee?: number
          id?: string
          is_active?: boolean
          payment_method: string
          payment_type?: string | null
          suffix_for_payment_brand?: string | null
          updated_at?: string
          vat_fee?: number
        }
        Update: {
          bank_fee_expense_type?: string | null
          bank_id?: string | null
          created_at?: string
          fixed_value?: number
          gateway_fee?: number
          id?: string
          is_active?: boolean
          payment_method?: string
          payment_type?: string | null
          suffix_for_payment_brand?: string | null
          updated_at?: string
          vat_fee?: number
        }
        Relationships: [
          {
            foreignKeyName: "payment_methods_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_transactions: {
        Row: {
          bank_transaction_id: string | null
          created_at: string
          id: string
          order_date_int: number | null
          order_number: string
          payment_amount: number | null
          payment_brand: string | null
          payment_card_number: string | null
          payment_location: string | null
          payment_method: string | null
          payment_reference: string | null
          redemption_ip: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_transaction_id?: string | null
          created_at?: string
          id?: string
          order_date_int?: number | null
          order_number: string
          payment_amount?: number | null
          payment_brand?: string | null
          payment_card_number?: string | null
          payment_location?: string | null
          payment_method?: string | null
          payment_reference?: string | null
          redemption_ip?: string | null
          updated_at?: string
        }
        Update: {
          bank_transaction_id?: string | null
          created_at?: string
          id?: string
          order_date_int?: number | null
          order_number?: string
          payment_amount?: number | null
          payment_brand?: string | null
          payment_card_number?: string | null
          payment_location?: string | null
          payment_method?: string | null
          payment_reference?: string | null
          redemption_ip?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      payroll_element_eligibility: {
        Row: {
          created_at: string
          department_id: string | null
          element_id: string
          id: string
          job_position_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department_id?: string | null
          element_id: string
          id?: string
          job_position_id?: string | null
        }
        Update: {
          created_at?: string
          department_id?: string | null
          element_id?: string
          id?: string
          job_position_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payroll_element_eligibility_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_element_eligibility_element_id_fkey"
            columns: ["element_id"]
            isOneToOne: false
            referencedRelation: "payroll_elements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_element_eligibility_job_position_id_fkey"
            columns: ["job_position_id"]
            isOneToOne: false
            referencedRelation: "job_positions"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_elements: {
        Row: {
          calculation_type: string
          classification: string | null
          code: string
          created_at: string
          default_amount: number | null
          element_account: string | null
          element_account_name: string | null
          element_type: string
          formula: string | null
          id: string
          is_absence_element: boolean
          is_active: boolean
          is_basic_salary_element: boolean
          is_delay_minutes_element: boolean
          name_ar: string | null
          name_en: string
          sort_order: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          calculation_type?: string
          classification?: string | null
          code: string
          created_at?: string
          default_amount?: number | null
          element_account?: string | null
          element_account_name?: string | null
          element_type: string
          formula?: string | null
          id?: string
          is_absence_element?: boolean
          is_active?: boolean
          is_basic_salary_element?: boolean
          is_delay_minutes_element?: boolean
          name_ar?: string | null
          name_en: string
          sort_order?: number | null
          updated_at?: string
        }
        Update: {
          calculation_type?: string
          classification?: string | null
          code?: string
          created_at?: string
          default_amount?: number | null
          element_account?: string | null
          element_account_name?: string | null
          element_type?: string
          formula?: string | null
          id?: string
          is_absence_element?: boolean
          is_active?: boolean
          is_basic_salary_element?: boolean
          is_delay_minutes_element?: boolean
          name_ar?: string | null
          name_en?: string
          sort_order?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      payroll_employee_elements: {
        Row: {
          amount: number
          created_at: string
          effective_from: string | null
          effective_to: string | null
          element_id: string
          employee_id: string
          id: string
          is_active: boolean
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          effective_from?: string | null
          effective_to?: string | null
          element_id: string
          employee_id: string
          id?: string
          is_active?: boolean
          notes?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          effective_from?: string | null
          effective_to?: string | null
          element_id?: string
          employee_id?: string
          id?: string
          is_active?: boolean
          notes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payroll_employee_elements_element_id_fkey"
            columns: ["element_id"]
            isOneToOne: false
            referencedRelation: "payroll_elements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_employee_elements_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_month_locks: {
        Row: {
          created_at: string
          id: string
          is_locked: boolean
          locked_at: string
          locked_by: string | null
          notes: string | null
          period_month: number
          period_year: number
          unlocked_at: string | null
          unlocked_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_locked?: boolean
          locked_at?: string
          locked_by?: string | null
          notes?: string | null
          period_month: number
          period_year: number
          unlocked_at?: string | null
          unlocked_by?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_locked?: boolean
          locked_at?: string
          locked_by?: string | null
          notes?: string | null
          period_month?: number
          period_year?: number
          unlocked_at?: string | null
          unlocked_by?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      payroll_run_lines: {
        Row: {
          amount: number
          created_at: string
          element_id: string
          element_type: string
          employee_id: string
          id: string
          minutes: number | null
          notes: string | null
          run_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          element_id: string
          element_type: string
          employee_id: string
          id?: string
          minutes?: number | null
          notes?: string | null
          run_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          element_id?: string
          element_type?: string
          employee_id?: string
          id?: string
          minutes?: number | null
          notes?: string | null
          run_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payroll_run_lines_element_id_fkey"
            columns: ["element_id"]
            isOneToOne: false
            referencedRelation: "payroll_elements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_run_lines_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_run_lines_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "payroll_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_runs: {
        Row: {
          confirmed_at: string | null
          confirmed_by: string | null
          created_at: string
          created_by: string | null
          employee_count: number | null
          id: string
          notes: string | null
          period_month: number
          period_year: number
          sar_currency_rate: number | null
          sent_to_accounting_at: string | null
          sent_to_accounting_by: string | null
          status: string
          total_deductions: number | null
          total_employer_contributions: number | null
          total_gross: number | null
          total_net: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          created_by?: string | null
          employee_count?: number | null
          id?: string
          notes?: string | null
          period_month: number
          period_year: number
          sar_currency_rate?: number | null
          sent_to_accounting_at?: string | null
          sent_to_accounting_by?: string | null
          status?: string
          total_deductions?: number | null
          total_employer_contributions?: number | null
          total_gross?: number | null
          total_net?: number | null
          updated_at?: string
        }
        Update: {
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          created_by?: string | null
          employee_count?: number | null
          id?: string
          notes?: string | null
          period_month?: number
          period_year?: number
          sar_currency_rate?: number | null
          sent_to_accounting_at?: string | null
          sent_to_accounting_by?: string | null
          status?: string
          total_deductions?: number | null
          total_employer_contributions?: number | null
          total_gross?: number | null
          total_net?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      payroll_variable_entries: {
        Row: {
          amount: number
          created_at: string
          element_id: string
          employee_id: string
          id: string
          notes: string | null
          period_month: number
          period_year: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          element_id: string
          employee_id: string
          id?: string
          notes?: string | null
          period_month: number
          period_year: number
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          element_id?: string
          employee_id?: string
          id?: string
          notes?: string | null
          period_month?: number
          period_year?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payroll_variable_entries_element_id_fkey"
            columns: ["element_id"]
            isOneToOne: false
            referencedRelation: "payroll_elements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_variable_entries_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      pricing_scenarios: {
        Row: {
          brand_id: string | null
          created_at: string
          created_by: string
          created_by_name: string | null
          description: string
          excluded_coins: number[] | null
          id: string
          inputs: NonNullable<Json>
          is_active: boolean
          selected_payment_method_ids: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          created_at?: string
          created_by: string
          created_by_name?: string | null
          description: string
          excluded_coins?: number[] | null
          id?: string
          inputs: NonNullable<Json>
          is_active?: boolean
          selected_payment_method_ids?: string[]
          updated_at?: string
        }
        Update: {
          brand_id?: string | null
          created_at?: string
          created_by?: string
          created_by_name?: string | null
          description?: string
          excluded_coins?: number[] | null
          id?: string
          inputs?: NonNullable<Json>
          is_active?: boolean
          selected_payment_method_ids?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pricing_scenarios_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          abc_analysis: string | null
          allow_purchase: boolean
          barcode: string | null
          brand_code: string | null
          brand_name: string | null
          brand_type: string | null
          category: string | null
          coins_number: number | null
          created_at: string
          creation_source: string | null
          customer_group_prices: Json | null
          description: string | null
          discounts: Json | null
          free_coins: Json | null
          id: string
          is_main_product: boolean | null
          leadtime: number | null
          max_coins: number | null
          maximum_order_quantity: number | null
          meta_description_ar: string | null
          meta_description_en: string | null
          meta_keywords_ar: string | null
          meta_keywords_en: string | null
          meta_title_ar: string | null
          meta_title_en: string | null
          min_coins: number | null
          minimum_order_quantity: number | null
          mobile_enabled: boolean | null
          non_stock: boolean
          notes: string | null
          odoo_product_id: number | null
          odoo_sync_status: string | null
          odoo_synced_at: string | null
          options: Json | null
          product_cost: string | null
          product_id: string | null
          product_name: string
          product_price: string | null
          reorder_point: number | null
          safety_stock: number | null
          sku: string | null
          status: string
          stock_quantity: number | null
          supplier: string | null
          tax_type: string | null
          uom: string | null
          updated_at: string
          weight: number | null
        }
        ComputedFields: never
        Insert: {
          abc_analysis?: string | null
          allow_purchase?: boolean
          barcode?: string | null
          brand_code?: string | null
          brand_name?: string | null
          brand_type?: string | null
          category?: string | null
          coins_number?: number | null
          created_at?: string
          creation_source?: string | null
          customer_group_prices?: Json | null
          description?: string | null
          discounts?: Json | null
          free_coins?: Json | null
          id?: string
          is_main_product?: boolean | null
          leadtime?: number | null
          max_coins?: number | null
          maximum_order_quantity?: number | null
          meta_description_ar?: string | null
          meta_description_en?: string | null
          meta_keywords_ar?: string | null
          meta_keywords_en?: string | null
          meta_title_ar?: string | null
          meta_title_en?: string | null
          min_coins?: number | null
          minimum_order_quantity?: number | null
          mobile_enabled?: boolean | null
          non_stock?: boolean
          notes?: string | null
          odoo_product_id?: number | null
          odoo_sync_status?: string | null
          odoo_synced_at?: string | null
          options?: Json | null
          product_cost?: string | null
          product_id?: string | null
          product_name: string
          product_price?: string | null
          reorder_point?: number | null
          safety_stock?: number | null
          sku?: string | null
          status?: string
          stock_quantity?: number | null
          supplier?: string | null
          tax_type?: string | null
          uom?: string | null
          updated_at?: string
          weight?: number | null
        }
        Update: {
          abc_analysis?: string | null
          allow_purchase?: boolean
          barcode?: string | null
          brand_code?: string | null
          brand_name?: string | null
          brand_type?: string | null
          category?: string | null
          coins_number?: number | null
          created_at?: string
          creation_source?: string | null
          customer_group_prices?: Json | null
          description?: string | null
          discounts?: Json | null
          free_coins?: Json | null
          id?: string
          is_main_product?: boolean | null
          leadtime?: number | null
          max_coins?: number | null
          maximum_order_quantity?: number | null
          meta_description_ar?: string | null
          meta_description_en?: string | null
          meta_keywords_ar?: string | null
          meta_keywords_en?: string | null
          meta_title_ar?: string | null
          meta_title_en?: string | null
          min_coins?: number | null
          minimum_order_quantity?: number | null
          mobile_enabled?: boolean | null
          non_stock?: boolean
          notes?: string | null
          odoo_product_id?: number | null
          odoo_sync_status?: string | null
          odoo_synced_at?: string | null
          options?: Json | null
          product_cost?: string | null
          product_id?: string | null
          product_name?: string
          product_price?: string | null
          reorder_point?: number | null
          safety_stock?: number | null
          sku?: string | null
          status?: string
          stock_quantity?: number | null
          supplier?: string | null
          tax_type?: string | null
          uom?: string | null
          updated_at?: string
          weight?: number | null
        }
        Relationships: []
      }
      products_backup: {
        Row: {
          abc_analysis: string | null
          allow_purchase: boolean
          backed_up_at: string
          backed_up_by: string | null
          backup_id: string
          barcode: string | null
          brand_code: string | null
          brand_name: string | null
          brand_type: string | null
          category: string | null
          coins_number: number | null
          customer_group_prices: Json | null
          description: string | null
          discounts: Json | null
          free_coins: Json | null
          id: string
          is_main_product: boolean | null
          leadtime: number | null
          max_coins: number | null
          maximum_order_quantity: number | null
          meta_description_ar: string | null
          meta_description_en: string | null
          meta_keywords_ar: string | null
          meta_keywords_en: string | null
          meta_title_ar: string | null
          meta_title_en: string | null
          min_coins: number | null
          minimum_order_quantity: number | null
          mobile_enabled: boolean | null
          non_stock: boolean
          notes: string | null
          odoo_product_id: number | null
          odoo_sync_status: string | null
          odoo_synced_at: string | null
          options: Json | null
          original_created_at: string | null
          original_product_id: string
          original_updated_at: string | null
          product_cost: string | null
          product_id: string | null
          product_name: string
          product_price: string | null
          reorder_point: number | null
          safety_stock: number | null
          sku: string | null
          status: string
          stock_quantity: number | null
          supplier: string | null
          tax_type: string | null
          weight: number | null
        }
        ComputedFields: never
        Insert: {
          abc_analysis?: string | null
          allow_purchase?: boolean
          backed_up_at?: string
          backed_up_by?: string | null
          backup_id: string
          barcode?: string | null
          brand_code?: string | null
          brand_name?: string | null
          brand_type?: string | null
          category?: string | null
          coins_number?: number | null
          customer_group_prices?: Json | null
          description?: string | null
          discounts?: Json | null
          free_coins?: Json | null
          id?: string
          is_main_product?: boolean | null
          leadtime?: number | null
          max_coins?: number | null
          maximum_order_quantity?: number | null
          meta_description_ar?: string | null
          meta_description_en?: string | null
          meta_keywords_ar?: string | null
          meta_keywords_en?: string | null
          meta_title_ar?: string | null
          meta_title_en?: string | null
          min_coins?: number | null
          minimum_order_quantity?: number | null
          mobile_enabled?: boolean | null
          non_stock?: boolean
          notes?: string | null
          odoo_product_id?: number | null
          odoo_sync_status?: string | null
          odoo_synced_at?: string | null
          options?: Json | null
          original_created_at?: string | null
          original_product_id: string
          original_updated_at?: string | null
          product_cost?: string | null
          product_id?: string | null
          product_name: string
          product_price?: string | null
          reorder_point?: number | null
          safety_stock?: number | null
          sku?: string | null
          status?: string
          stock_quantity?: number | null
          supplier?: string | null
          tax_type?: string | null
          weight?: number | null
        }
        Update: {
          abc_analysis?: string | null
          allow_purchase?: boolean
          backed_up_at?: string
          backed_up_by?: string | null
          backup_id?: string
          barcode?: string | null
          brand_code?: string | null
          brand_name?: string | null
          brand_type?: string | null
          category?: string | null
          coins_number?: number | null
          customer_group_prices?: Json | null
          description?: string | null
          discounts?: Json | null
          free_coins?: Json | null
          id?: string
          is_main_product?: boolean | null
          leadtime?: number | null
          max_coins?: number | null
          maximum_order_quantity?: number | null
          meta_description_ar?: string | null
          meta_description_en?: string | null
          meta_keywords_ar?: string | null
          meta_keywords_en?: string | null
          meta_title_ar?: string | null
          meta_title_en?: string | null
          min_coins?: number | null
          minimum_order_quantity?: number | null
          mobile_enabled?: boolean | null
          non_stock?: boolean
          notes?: string | null
          odoo_product_id?: number | null
          odoo_sync_status?: string | null
          odoo_synced_at?: string | null
          options?: Json | null
          original_created_at?: string | null
          original_product_id?: string
          original_updated_at?: string | null
          product_cost?: string | null
          product_id?: string | null
          product_name?: string
          product_price?: string | null
          reorder_point?: number | null
          safety_stock?: number | null
          sku?: string | null
          status?: string
          stock_quantity?: number | null
          supplier?: string | null
          tax_type?: string | null
          weight?: number | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          can_view_all_tickets: boolean | null
          created_at: string
          default_department_id: string | null
          email: string
          email_password: string | null
          id: string
          is_active: boolean
          is_external_guest: boolean
          job_position_id: string | null
          mail_type_id: string | null
          mobile_number: string | null
          must_change_password: boolean
          salesman_code: string | null
          transaction_column_order: Json | null
          transaction_column_visibility: Json | null
          transaction_group_by: Json | null
          updated_at: string
          user_id: string
          user_name: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          can_view_all_tickets?: boolean | null
          created_at?: string
          default_department_id?: string | null
          email: string
          email_password?: string | null
          id?: string
          is_active?: boolean
          is_external_guest?: boolean
          job_position_id?: string | null
          mail_type_id?: string | null
          mobile_number?: string | null
          must_change_password?: boolean
          salesman_code?: string | null
          transaction_column_order?: Json | null
          transaction_column_visibility?: Json | null
          transaction_group_by?: Json | null
          updated_at?: string
          user_id: string
          user_name: string
        }
        Update: {
          avatar_url?: string | null
          can_view_all_tickets?: boolean | null
          created_at?: string
          default_department_id?: string | null
          email?: string
          email_password?: string | null
          id?: string
          is_active?: boolean
          is_external_guest?: boolean
          job_position_id?: string | null
          mail_type_id?: string | null
          mobile_number?: string | null
          must_change_password?: boolean
          salesman_code?: string | null
          transaction_column_order?: Json | null
          transaction_column_visibility?: Json | null
          transaction_group_by?: Json | null
          updated_at?: string
          user_id?: string
          user_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_default_department_id_fkey"
            columns: ["default_department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_job_position_id_fkey"
            columns: ["job_position_id"]
            isOneToOne: false
            referencedRelation: "job_positions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_mail_type_id_fkey"
            columns: ["mail_type_id"]
            isOneToOne: false
            referencedRelation: "mail_types"
            referencedColumns: ["id"]
          },
        ]
      }
      project_departments: {
        Row: {
          created_at: string
          department_id: string
          id: string
          project_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department_id: string
          id?: string
          project_id: string
        }
        Update: {
          created_at?: string
          department_id?: string
          id?: string
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_departments_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_departments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_guests: {
        Row: {
          accepted_at: string | null
          email: string
          id: string
          invite_token: string
          invited_at: string
          invited_by: string
          project_id: string
          role: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          email: string
          id?: string
          invite_token?: string
          invited_at?: string
          invited_by: string
          project_id: string
          role: string
          user_id?: string | null
        }
        Update: {
          accepted_at?: string | null
          email?: string
          id?: string
          invite_token?: string
          invited_at?: string
          invited_by?: string
          project_id?: string
          role?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_guests_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_members: {
        Row: {
          created_at: string
          id: string
          project_id: string
          role: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          project_id: string
          role?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          project_id?: string
          role?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_members_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_task_phases: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          phase_color: string
          phase_key: string
          phase_name: string
          phase_name_ar: string | null
          phase_order: number
          project_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          phase_color?: string
          phase_key: string
          phase_name: string
          phase_name_ar?: string | null
          phase_order?: number
          project_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          phase_color?: string
          phase_key?: string
          phase_name?: string
          phase_name_ar?: string | null
          phase_order?: number
          project_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_task_phases_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          created_at: string
          created_by: string
          department_id: string
          description: string | null
          end_date: string | null
          id: string
          name: string
          start_date: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          department_id: string
          description?: string | null
          end_date?: string | null
          id?: string
          name: string
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          department_id?: string
          description?: string | null
          end_date?: string | null
          id?: string
          name?: string
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_items: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          item_code: string | null
          item_name: string
          item_name_ar: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          item_code?: string | null
          item_name: string
          item_name_ar?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          item_code?: string | null
          item_name?: string
          item_name_ar?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      purpletransaction: {
        Row: {
          bank_fee: number | null
          brand_code: string | null
          brand_name: string | null
          coins_number: number | null
          company: string | null
          cost_price: number | null
          cost_sold: number | null
          created_at: string
          created_at_date: string | null
          created_at_date_int: number | null
          created_at_date_int_utc: number | null
          customer_ip: string | null
          customer_name: string | null
          customer_phone: string | null
          device_fingerprint: string | null
          id: string
          is_api_reviewed: boolean | null
          is_deleted: boolean
          is_point: boolean | null
          line_no: number
          media: string | null
          order_number: string | null
          order_status: string | null
          ordernumber: string | null
          payment_brand: string | null
          payment_card_number: string | null
          payment_method: string | null
          payment_reference: string | null
          payment_term: string | null
          payment_type: string | null
          player_id: string | null
          point_value: number | null
          product_id: string | null
          product_name: string | null
          profit: number | null
          profit_center: string | null
          qty: number | null
          register_user_id: number | null
          revenue_source: string | null
          sales_person: string | null
          sales_reference: string | null
          sendodoo: boolean | null
          sendsajel: boolean
          source: string
          status: number | null
          status_description: string | null
          total: number | null
          trans_type: string | null
          transaction_location: string | null
          transaction_type: string | null
          unit_price: number | null
          updated_at: string
          user_name: string | null
          vendor_name: string | null
        }
        ComputedFields: never
        Insert: {
          bank_fee?: number | null
          brand_code?: string | null
          brand_name?: string | null
          coins_number?: number | null
          company?: string | null
          cost_price?: number | null
          cost_sold?: number | null
          created_at?: string
          created_at_date?: string | null
          created_at_date_int?: never
          created_at_date_int_utc?: number | null
          customer_ip?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          device_fingerprint?: string | null
          id?: string
          is_api_reviewed?: boolean | null
          is_deleted?: boolean
          is_point?: boolean | null
          line_no?: number
          media?: string | null
          order_number?: string | null
          order_status?: string | null
          ordernumber?: string | null
          payment_brand?: string | null
          payment_card_number?: string | null
          payment_method?: string | null
          payment_reference?: string | null
          payment_term?: string | null
          payment_type?: string | null
          player_id?: string | null
          point_value?: number | null
          product_id?: string | null
          product_name?: string | null
          profit?: number | null
          profit_center?: string | null
          qty?: number | null
          register_user_id?: number | null
          revenue_source?: never
          sales_person?: string | null
          sales_reference?: string | null
          sendodoo?: boolean | null
          sendsajel?: boolean
          source?: string
          status?: number | null
          status_description?: string | null
          total?: number | null
          trans_type?: string | null
          transaction_location?: string | null
          transaction_type?: string | null
          unit_price?: number | null
          updated_at?: string
          user_name?: string | null
          vendor_name?: string | null
        }
        Update: {
          bank_fee?: number | null
          brand_code?: string | null
          brand_name?: string | null
          coins_number?: number | null
          company?: string | null
          cost_price?: number | null
          cost_sold?: number | null
          created_at?: string
          created_at_date?: string | null
          created_at_date_int?: never
          created_at_date_int_utc?: number | null
          customer_ip?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          device_fingerprint?: string | null
          id?: string
          is_api_reviewed?: boolean | null
          is_deleted?: boolean
          is_point?: boolean | null
          line_no?: number
          media?: string | null
          order_number?: string | null
          order_status?: string | null
          ordernumber?: string | null
          payment_brand?: string | null
          payment_card_number?: string | null
          payment_method?: string | null
          payment_reference?: string | null
          payment_term?: string | null
          payment_type?: string | null
          player_id?: string | null
          point_value?: number | null
          product_id?: string | null
          product_name?: string | null
          profit?: number | null
          profit_center?: string | null
          qty?: number | null
          register_user_id?: number | null
          revenue_source?: never
          sales_person?: string | null
          sales_reference?: string | null
          sendodoo?: boolean | null
          sendsajel?: boolean
          source?: string
          status?: number | null
          status_description?: string | null
          total?: number | null
          trans_type?: string | null
          transaction_location?: string | null
          transaction_type?: string | null
          unit_price?: number | null
          updated_at?: string
          user_name?: string | null
          vendor_name?: string | null
        }
        Relationships: []
      }
      purpletransaction_temp: {
        Row: {
          bank_fee: number | null
          brand_code: string | null
          brand_name: string | null
          coins_number: number | null
          company: string | null
          cost_price: number | null
          cost_sold: number | null
          created_at: string
          created_at_date: string | null
          created_at_date_int: number | null
          customer_ip: string | null
          customer_name: string | null
          customer_phone: string | null
          device_fingerprint: string | null
          id: string
          is_api_reviewed: boolean | null
          is_deleted: boolean
          is_point: boolean | null
          media: string | null
          order_number: string | null
          order_status: string | null
          ordernumber: string | null
          payment_brand: string | null
          payment_method: string | null
          payment_term: string | null
          payment_type: string | null
          player_id: string | null
          point_value: number | null
          product_id: string | null
          product_name: string | null
          profit: number | null
          profit_center: string | null
          qty: number | null
          register_user_id: number | null
          sendodoo: boolean | null
          status: number | null
          status_description: string | null
          total: number | null
          trans_type: string | null
          transaction_location: string | null
          transaction_type: string | null
          unit_price: number | null
          updated_at: string
          user_name: string | null
          vendor_name: string | null
        }
        ComputedFields: never
        Insert: {
          bank_fee?: number | null
          brand_code?: string | null
          brand_name?: string | null
          coins_number?: number | null
          company?: string | null
          cost_price?: number | null
          cost_sold?: number | null
          created_at?: string
          created_at_date?: string | null
          created_at_date_int?: number | null
          customer_ip?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          device_fingerprint?: string | null
          id?: string
          is_api_reviewed?: boolean | null
          is_deleted?: boolean
          is_point?: boolean | null
          media?: string | null
          order_number?: string | null
          order_status?: string | null
          ordernumber?: string | null
          payment_brand?: string | null
          payment_method?: string | null
          payment_term?: string | null
          payment_type?: string | null
          player_id?: string | null
          point_value?: number | null
          product_id?: string | null
          product_name?: string | null
          profit?: number | null
          profit_center?: string | null
          qty?: number | null
          register_user_id?: number | null
          sendodoo?: boolean | null
          status?: number | null
          status_description?: string | null
          total?: number | null
          trans_type?: string | null
          transaction_location?: string | null
          transaction_type?: string | null
          unit_price?: number | null
          updated_at?: string
          user_name?: string | null
          vendor_name?: string | null
        }
        Update: {
          bank_fee?: number | null
          brand_code?: string | null
          brand_name?: string | null
          coins_number?: number | null
          company?: string | null
          cost_price?: number | null
          cost_sold?: number | null
          created_at?: string
          created_at_date?: string | null
          created_at_date_int?: number | null
          customer_ip?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          device_fingerprint?: string | null
          id?: string
          is_api_reviewed?: boolean | null
          is_deleted?: boolean
          is_point?: boolean | null
          media?: string | null
          order_number?: string | null
          order_status?: string | null
          ordernumber?: string | null
          payment_brand?: string | null
          payment_method?: string | null
          payment_term?: string | null
          payment_type?: string | null
          player_id?: string | null
          point_value?: number | null
          product_id?: string | null
          product_name?: string | null
          profit?: number | null
          profit_center?: string | null
          qty?: number | null
          register_user_id?: number | null
          sendodoo?: boolean | null
          status?: number | null
          status_description?: string | null
          total?: number | null
          trans_type?: string | null
          transaction_location?: string | null
          transaction_type?: string | null
          unit_price?: number | null
          updated_at?: string
          user_name?: string | null
          vendor_name?: string | null
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          updated_at?: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      query_cache: {
        Row: {
          cache_data: NonNullable<Json>
          cache_key: string
          created_at: string
          expires_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          cache_data: NonNullable<Json>
          cache_key: string
          created_at?: string
          expires_at: string
          id?: string
        }
        Update: {
          cache_data?: NonNullable<Json>
          cache_key?: string
          created_at?: string
          expires_at?: string
          id?: string
        }
        Relationships: []
      }
      receiving_coins_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          file_size: number | null
          header_id: string
          id: string
          mime_type: string | null
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          file_size?: number | null
          header_id: string
          id?: string
          mime_type?: string | null
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number | null
          header_id?: string
          id?: string
          mime_type?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "receiving_coins_attachments_header_id_fkey"
            columns: ["header_id"]
            isOneToOne: false
            referencedRelation: "receiving_coins_header"
            referencedColumns: ["id"]
          },
        ]
      }
      receiving_coins_header: {
        Row: {
          bank_id: string | null
          brand_id: string | null
          control_amount: number
          created_at: string
          created_by: string | null
          currency_id: string | null
          exchange_rate: number | null
          id: string
          notes: string | null
          purchase_order_id: string | null
          receipt_date: string
          receipt_number: string
          receiver_name: string | null
          sajel_payload: Json | null
          sajel_response: Json | null
          sent_to_accounting: boolean
          sent_to_accounting_at: string | null
          sent_to_accounting_by: string | null
          status: string
          supplier_id: string | null
          total_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_id?: string | null
          brand_id?: string | null
          control_amount?: number
          created_at?: string
          created_by?: string | null
          currency_id?: string | null
          exchange_rate?: number | null
          id?: string
          notes?: string | null
          purchase_order_id?: string | null
          receipt_date?: string
          receipt_number: string
          receiver_name?: string | null
          sajel_payload?: Json | null
          sajel_response?: Json | null
          sent_to_accounting?: boolean
          sent_to_accounting_at?: string | null
          sent_to_accounting_by?: string | null
          status?: string
          supplier_id?: string | null
          total_amount?: number
          updated_at?: string
        }
        Update: {
          bank_id?: string | null
          brand_id?: string | null
          control_amount?: number
          created_at?: string
          created_by?: string | null
          currency_id?: string | null
          exchange_rate?: number | null
          id?: string
          notes?: string | null
          purchase_order_id?: string | null
          receipt_date?: string
          receipt_number?: string
          receiver_name?: string | null
          sajel_payload?: Json | null
          sajel_response?: Json | null
          sent_to_accounting?: boolean
          sent_to_accounting_at?: string | null
          sent_to_accounting_by?: string | null
          status?: string
          supplier_id?: string | null
          total_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "receiving_coins_header_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receiving_coins_header_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receiving_coins_header_currency_id_fkey"
            columns: ["currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receiving_coins_header_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "coins_purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receiving_coins_header_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      receiving_coins_line: {
        Row: {
          brand_id: string | null
          brand_name: string | null
          coins: number
          confirmed_at: string | null
          confirmed_by: string | null
          confirmed_by_name: string | null
          created_at: string
          header_id: string
          id: string
          is_confirmed: boolean | null
          product_id: string | null
          product_name: string | null
          supplier_id: string | null
          total: number | null
          unit_price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          brand_name?: string | null
          coins?: number
          confirmed_at?: string | null
          confirmed_by?: string | null
          confirmed_by_name?: string | null
          created_at?: string
          header_id: string
          id?: string
          is_confirmed?: boolean | null
          product_id?: string | null
          product_name?: string | null
          supplier_id?: string | null
          total?: never
          unit_price?: number
          updated_at?: string
        }
        Update: {
          brand_id?: string | null
          brand_name?: string | null
          coins?: number
          confirmed_at?: string | null
          confirmed_by?: string | null
          confirmed_by_name?: string | null
          created_at?: string
          header_id?: string
          id?: string
          is_confirmed?: boolean | null
          product_id?: string | null
          product_name?: string | null
          supplier_id?: string | null
          total?: never
          unit_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "receiving_coins_line_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receiving_coins_line_header_id_fkey"
            columns: ["header_id"]
            isOneToOne: false
            referencedRelation: "receiving_coins_header"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receiving_coins_line_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "receiving_coins_line_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      riyad_statement_auto_imports: {
        Row: {
          created_at: string
          current_file_index: number | null
          current_step: string | null
          email_subject: string | null
          error_message: string | null
          extra_columns: string[] | null
          found_files: Json | null
          id: string
          import_date: string
          missing_columns: string[] | null
          records_inserted: number
          records_skipped: number
          status: string
          total_files: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_file_index?: number | null
          current_step?: string | null
          email_subject?: string | null
          error_message?: string | null
          extra_columns?: string[] | null
          found_files?: Json | null
          id?: string
          import_date?: string
          missing_columns?: string[] | null
          records_inserted?: number
          records_skipped?: number
          status?: string
          total_files?: number | null
        }
        Update: {
          created_at?: string
          current_file_index?: number | null
          current_step?: string | null
          email_subject?: string | null
          error_message?: string | null
          extra_columns?: string[] | null
          found_files?: Json | null
          id?: string
          import_date?: string
          missing_columns?: string[] | null
          records_inserted?: number
          records_skipped?: number
          status?: string
          total_files?: number | null
        }
        Relationships: []
      }
      riyadbankstatement: {
        Row: {
          acquirer_private_data: string | null
          agg_fee: string | null
          agg_vat: string | null
          auth_code: string | null
          card_number: string | null
          card_type: string | null
          created_at: string
          fee: string | null
          id: string
          merchant_account: string | null
          merchant_name: string | null
          net_amount: string | null
          payment_date: string | null
          payment_number: string | null
          payment_reference: string | null
          posting_date: string | null
          rb_fee: string | null
          rb_vat: string | null
          terminal_id: string | null
          txn_amount: string | null
          txn_certificate: string | null
          txn_date: string | null
          txn_date_only: string | null
          txn_number: string | null
          txn_type: string | null
          updated_at: string
          vat: string | null
          vat_2: string | null
        }
        ComputedFields: never
        Insert: {
          acquirer_private_data?: string | null
          agg_fee?: string | null
          agg_vat?: string | null
          auth_code?: string | null
          card_number?: string | null
          card_type?: string | null
          created_at?: string
          fee?: string | null
          id?: string
          merchant_account?: string | null
          merchant_name?: string | null
          net_amount?: string | null
          payment_date?: string | null
          payment_number?: string | null
          payment_reference?: string | null
          posting_date?: string | null
          rb_fee?: string | null
          rb_vat?: string | null
          terminal_id?: string | null
          txn_amount?: string | null
          txn_certificate?: string | null
          txn_date?: string | null
          txn_date_only?: string | null
          txn_number?: string | null
          txn_type?: string | null
          updated_at?: string
          vat?: string | null
          vat_2?: string | null
        }
        Update: {
          acquirer_private_data?: string | null
          agg_fee?: string | null
          agg_vat?: string | null
          auth_code?: string | null
          card_number?: string | null
          card_type?: string | null
          created_at?: string
          fee?: string | null
          id?: string
          merchant_account?: string | null
          merchant_name?: string | null
          net_amount?: string | null
          payment_date?: string | null
          payment_number?: string | null
          payment_reference?: string | null
          posting_date?: string | null
          rb_fee?: string | null
          rb_vat?: string | null
          terminal_id?: string | null
          txn_amount?: string | null
          txn_certificate?: string | null
          txn_date?: string | null
          txn_date_only?: string | null
          txn_number?: string | null
          txn_type?: string | null
          updated_at?: string
          vat?: string | null
          vat_2?: string | null
        }
        Relationships: []
      }
      sajel_erp_settings: {
        Row: {
          ap_invoice_api_type: string | null
          ap_invoice_api_url: string | null
          api_key: string | null
          chart_of_account_api_type: string | null
          chart_of_account_api_url: string | null
          created_at: string
          expense_entry_api_type: string | null
          expense_entry_api_url: string | null
          generate_batch_number_api_type: string | null
          generate_batch_number_url: string | null
          id: string
          one_step_combined_transaction_api_type: string | null
          one_step_combined_transaction_url: string | null
          payment_api_type: string | null
          payment_api_url: string | null
          payroll_api_type: string | null
          payroll_api_url: string | null
          stock_issue_api_type: string | null
          stock_issue_api_url: string | null
          stock_movement_api_type: string | null
          stock_movement_api_url: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          ap_invoice_api_type?: string | null
          ap_invoice_api_url?: string | null
          api_key?: string | null
          chart_of_account_api_type?: string | null
          chart_of_account_api_url?: string | null
          created_at?: string
          expense_entry_api_type?: string | null
          expense_entry_api_url?: string | null
          generate_batch_number_api_type?: string | null
          generate_batch_number_url?: string | null
          id?: string
          one_step_combined_transaction_api_type?: string | null
          one_step_combined_transaction_url?: string | null
          payment_api_type?: string | null
          payment_api_url?: string | null
          payroll_api_type?: string | null
          payroll_api_url?: string | null
          stock_issue_api_type?: string | null
          stock_issue_api_url?: string | null
          stock_movement_api_type?: string | null
          stock_movement_api_url?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          ap_invoice_api_type?: string | null
          ap_invoice_api_url?: string | null
          api_key?: string | null
          chart_of_account_api_type?: string | null
          chart_of_account_api_url?: string | null
          created_at?: string
          expense_entry_api_type?: string | null
          expense_entry_api_url?: string | null
          generate_batch_number_api_type?: string | null
          generate_batch_number_url?: string | null
          id?: string
          one_step_combined_transaction_api_type?: string | null
          one_step_combined_transaction_url?: string | null
          payment_api_type?: string | null
          payment_api_url?: string | null
          payroll_api_type?: string | null
          payroll_api_url?: string | null
          stock_issue_api_type?: string | null
          stock_issue_api_url?: string | null
          stock_movement_api_type?: string | null
          stock_movement_api_url?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      sales_order_brand_mappings: {
        Row: {
          created_at: string
          id: string
          purple_brand_code: string | null
          purple_brand_id: string | null
          purple_brand_name: string | null
          source_brand_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          purple_brand_code?: string | null
          purple_brand_id?: string | null
          purple_brand_name?: string | null
          source_brand_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          purple_brand_code?: string | null
          purple_brand_id?: string | null
          purple_brand_name?: string | null
          source_brand_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_order_brand_mappings_purple_brand_id_fkey"
            columns: ["purple_brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_order_header: {
        Row: {
          company: string | null
          created_at: string
          customer_ip: string | null
          customer_name: string | null
          customer_phone: string
          device_fingerprint: string | null
          id: string
          is_point: boolean | null
          is_processed: boolean | null
          media: string | null
          order_date: string
          order_date_int: number | null
          order_date_int_utc: number | null
          order_number: string
          payment_term: string | null
          player_id: string | null
          point_value: number | null
          profit_center: string | null
          register_user_id: string | null
          sales_person: string | null
          status: number | null
          status_description: string | null
          transaction_location: string | null
          transaction_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          customer_ip?: string | null
          customer_name?: string | null
          customer_phone: string
          device_fingerprint?: string | null
          id?: string
          is_point?: boolean | null
          is_processed?: boolean | null
          media?: string | null
          order_date: string
          order_date_int?: number | null
          order_date_int_utc?: number | null
          order_number: string
          payment_term?: string | null
          player_id?: string | null
          point_value?: number | null
          profit_center?: string | null
          register_user_id?: string | null
          sales_person?: string | null
          status?: number | null
          status_description?: string | null
          transaction_location?: string | null
          transaction_type?: string | null
          updated_at?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          customer_ip?: string | null
          customer_name?: string | null
          customer_phone?: string
          device_fingerprint?: string | null
          id?: string
          is_point?: boolean | null
          is_processed?: boolean | null
          media?: string | null
          order_date?: string
          order_date_int?: number | null
          order_date_int_utc?: number | null
          order_number?: string
          payment_term?: string | null
          player_id?: string | null
          point_value?: number | null
          profit_center?: string | null
          register_user_id?: string | null
          sales_person?: string | null
          status?: number | null
          status_description?: string | null
          transaction_location?: string | null
          transaction_type?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      sales_order_line: {
        Row: {
          coins_number: number | null
          cost_price: number | null
          created_at: string
          id: string
          line_number: number
          line_status: number
          order_date_int: number | null
          order_number: string
          player_id: string | null
          point: number | null
          product_id: number | null
          product_sku: string | null
          quantity: number | null
          total: number | null
          total_cost: number | null
          unit_price: number | null
          updated_at: string
          vendor_name: string | null
        }
        ComputedFields: never
        Insert: {
          coins_number?: number | null
          cost_price?: number | null
          created_at?: string
          id?: string
          line_number: number
          line_status?: number
          order_date_int?: number | null
          order_number: string
          player_id?: string | null
          point?: number | null
          product_id?: number | null
          product_sku?: string | null
          quantity?: number | null
          total?: number | null
          total_cost?: number | null
          unit_price?: number | null
          updated_at?: string
          vendor_name?: string | null
        }
        Update: {
          coins_number?: number | null
          cost_price?: number | null
          created_at?: string
          id?: string
          line_number?: number
          line_status?: number
          order_date_int?: number | null
          order_number?: string
          player_id?: string | null
          point?: number | null
          product_id?: number | null
          product_sku?: string | null
          quantity?: number | null
          total?: number | null
          total_cost?: number | null
          unit_price?: number | null
          updated_at?: string
          vendor_name?: string | null
        }
        Relationships: []
      }
      sales_order_product_mappings: {
        Row: {
          created_at: string
          id: string
          purple_product_id: string | null
          purple_product_name: string | null
          source_brand_name: string
          source_product_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          purple_product_id?: string | null
          purple_product_name?: string | null
          source_brand_name?: string
          source_product_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          purple_product_id?: string | null
          purple_product_name?: string | null
          source_brand_name?: string
          source_product_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_order_product_mappings_purple_product_id_fkey"
            columns: ["purple_product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_order_supplier_mappings: {
        Row: {
          created_at: string
          id: string
          source_vendor_name: string
          supplier_id: string | null
          supplier_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          source_vendor_name: string
          supplier_id?: string | null
          supplier_name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          source_vendor_name?: string
          supplier_id?: string | null
          supplier_name?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_order_supplier_mappings_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_sheet_line_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_size: number | null
          file_type: string | null
          file_url: string
          id: string
          line_id: string
          sheet_order_id: string
          uploaded_by: string | null
          uploaded_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_size?: number | null
          file_type?: string | null
          file_url: string
          id?: string
          line_id: string
          sheet_order_id: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string
          id?: string
          line_id?: string
          sheet_order_id?: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sales_sheet_line_attachments_line_id_fkey"
            columns: ["line_id"]
            isOneToOne: false
            referencedRelation: "sales_sheet_order_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_sheet_line_attachments_sheet_order_id_fkey"
            columns: ["sheet_order_id"]
            isOneToOne: false
            referencedRelation: "sales_sheet_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_sheet_order_lines: {
        Row: {
          brand_id: string | null
          coins: number | null
          created_at: string
          currency_id: string | null
          extra_coins: number | null
          id: string
          line_number: number
          notes: string | null
          rate: number | null
          receiving_date: string | null
          sar_rate: number | null
          seller_name: string
          sheet_order_id: string
          total_sar: number | null
          updated_at: string
          usd_payment_amount: number | null
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          coins?: number | null
          created_at?: string
          currency_id?: string | null
          extra_coins?: number | null
          id?: string
          line_number?: number
          notes?: string | null
          rate?: number | null
          receiving_date?: string | null
          sar_rate?: number | null
          seller_name?: string
          sheet_order_id: string
          total_sar?: number | null
          updated_at?: string
          usd_payment_amount?: number | null
        }
        Update: {
          brand_id?: string | null
          coins?: number | null
          created_at?: string
          currency_id?: string | null
          extra_coins?: number | null
          id?: string
          line_number?: number
          notes?: string | null
          rate?: number | null
          receiving_date?: string | null
          sar_rate?: number | null
          seller_name?: string
          sheet_order_id?: string
          total_sar?: number | null
          updated_at?: string
          usd_payment_amount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "sales_sheet_order_lines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_sheet_order_lines_sheet_order_id_fkey"
            columns: ["sheet_order_id"]
            isOneToOne: false
            referencedRelation: "sales_sheet_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_sheet_orders: {
        Row: {
          accounting_approved_at: string | null
          accounting_approved_by: string | null
          accounting_approved_name: string | null
          accounting_notes: string | null
          bank_transfer_image: string | null
          brand_id: string | null
          coins_rate: number | null
          created_at: string
          created_by: string
          created_by_name: string | null
          current_phase: string
          extra_coins_rate: number | null
          id: string
          notes: string | null
          order_number: string
          phase_updated_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accounting_approved_at?: string | null
          accounting_approved_by?: string | null
          accounting_approved_name?: string | null
          accounting_notes?: string | null
          bank_transfer_image?: string | null
          brand_id?: string | null
          coins_rate?: number | null
          created_at?: string
          created_by: string
          created_by_name?: string | null
          current_phase?: string
          extra_coins_rate?: number | null
          id?: string
          notes?: string | null
          order_number?: string
          phase_updated_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          accounting_approved_at?: string | null
          accounting_approved_by?: string | null
          accounting_approved_name?: string | null
          accounting_notes?: string | null
          bank_transfer_image?: string | null
          brand_id?: string | null
          coins_rate?: number | null
          created_at?: string
          created_by?: string
          created_by_name?: string | null
          current_phase?: string
          extra_coins_rate?: number | null
          id?: string
          notes?: string | null
          order_number?: string
          phase_updated_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_sheet_orders_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_sheet_workflow_assignments: {
        Row: {
          created_at: string
          id: string
          phase: string
          user_id: string
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          phase: string
          user_id: string
          user_name?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          phase?: string
          user_id?: string
          user_name?: string | null
        }
        Relationships: []
      }
      saved_attendance: {
        Row: {
          absence_has_notice: boolean | null
          attendance_date: string
          auto_processed: boolean | null
          batch_id: string | null
          confirmed_at: string | null
          confirmed_by: string | null
          created_at: string
          deduction_amount: number | null
          deduction_notification_sent: boolean | null
          deduction_notification_sent_at: string | null
          deduction_rule_id: string | null
          difference_hours: number | null
          employee_code: string
          entry_notification_sent: boolean | null
          entry_notification_sent_at: string | null
          exit_notification_sent: boolean | null
          exit_notification_sent_at: string | null
          expected_hours: number | null
          filter_from_date: string | null
          filter_to_date: string | null
          has_issues: boolean | null
          id: string
          in_time: string | null
          is_confirmed: boolean | null
          notes: string | null
          out_time: string | null
          processing_source: string | null
          record_status: string | null
          saved_at: string
          saved_by: string
          total_hours: number | null
          updated_at: string
          updated_by: string | null
          vacation_type: string | null
        }
        ComputedFields: never
        Insert: {
          absence_has_notice?: boolean | null
          attendance_date: string
          auto_processed?: boolean | null
          batch_id?: string | null
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          deduction_amount?: number | null
          deduction_notification_sent?: boolean | null
          deduction_notification_sent_at?: string | null
          deduction_rule_id?: string | null
          difference_hours?: number | null
          employee_code: string
          entry_notification_sent?: boolean | null
          entry_notification_sent_at?: string | null
          exit_notification_sent?: boolean | null
          exit_notification_sent_at?: string | null
          expected_hours?: number | null
          filter_from_date?: string | null
          filter_to_date?: string | null
          has_issues?: boolean | null
          id?: string
          in_time?: string | null
          is_confirmed?: boolean | null
          notes?: string | null
          out_time?: string | null
          processing_source?: string | null
          record_status?: string | null
          saved_at?: string
          saved_by: string
          total_hours?: number | null
          updated_at?: string
          updated_by?: string | null
          vacation_type?: string | null
        }
        Update: {
          absence_has_notice?: boolean | null
          attendance_date?: string
          auto_processed?: boolean | null
          batch_id?: string | null
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          deduction_amount?: number | null
          deduction_notification_sent?: boolean | null
          deduction_notification_sent_at?: string | null
          deduction_rule_id?: string | null
          difference_hours?: number | null
          employee_code?: string
          entry_notification_sent?: boolean | null
          entry_notification_sent_at?: string | null
          exit_notification_sent?: boolean | null
          exit_notification_sent_at?: string | null
          expected_hours?: number | null
          filter_from_date?: string | null
          filter_to_date?: string | null
          has_issues?: boolean | null
          id?: string
          in_time?: string | null
          is_confirmed?: boolean | null
          notes?: string | null
          out_time?: string | null
          processing_source?: string | null
          record_status?: string | null
          saved_at?: string
          saved_by?: string
          total_hours?: number | null
          updated_at?: string
          updated_by?: string | null
          vacation_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "saved_attendance_deduction_rule_id_fkey"
            columns: ["deduction_rule_id"]
            isOneToOne: false
            referencedRelation: "deduction_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      security_alert_config: {
        Row: {
          alert_recipients: string[] | null
          alert_type: string
          created_at: string | null
          id: string
          is_enabled: boolean
          threshold: number
          time_window_minutes: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          alert_recipients?: string[] | null
          alert_type: string
          created_at?: string | null
          id?: string
          is_enabled?: boolean
          threshold?: number
          time_window_minutes?: number
          updated_at?: string | null
        }
        Update: {
          alert_recipients?: string[] | null
          alert_type?: string
          created_at?: string | null
          id?: string
          is_enabled?: boolean
          threshold?: number
          time_window_minutes?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      security_alerts_sent: {
        Row: {
          alert_type: string
          details: Json | null
          id: string
          sent_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          details?: Json | null
          id?: string
          sent_at?: string | null
          user_id?: string | null
        }
        Update: {
          alert_type?: string
          details?: Json | null
          id?: string
          sent_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      shift_admins: {
        Row: {
          admin_order: number
          created_at: string
          id: string
          shift_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_order?: number
          created_at?: string
          id?: string
          shift_id: string
          user_id: string
        }
        Update: {
          admin_order?: number
          created_at?: string
          id?: string
          shift_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shift_admins_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "shifts"
            referencedColumns: ["id"]
          },
        ]
      }
      shift_assignments: {
        Row: {
          assignment_date: string
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          shift_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assignment_date: string
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          shift_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assignment_date?: string
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          shift_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shift_assignments_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "shifts"
            referencedColumns: ["id"]
          },
        ]
      }
      shift_attendance: {
        Row: {
          attendance_date: string
          check_in_time: string
          created_at: string
          device_info: string | null
          id: string
          location_lat: number | null
          location_lng: number | null
          notes: string | null
          shift_assignment_id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attendance_date: string
          check_in_time?: string
          created_at?: string
          device_info?: string | null
          id?: string
          location_lat?: number | null
          location_lng?: number | null
          notes?: string | null
          shift_assignment_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attendance_date?: string
          check_in_time?: string
          created_at?: string
          device_info?: string | null
          id?: string
          location_lat?: number | null
          location_lng?: number | null
          notes?: string | null
          shift_assignment_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shift_attendance_shift_assignment_id_fkey"
            columns: ["shift_assignment_id"]
            isOneToOne: false
            referencedRelation: "shift_assignments"
            referencedColumns: ["id"]
          },
        ]
      }
      shift_attendance_reminders: {
        Row: {
          id: string
          reminder_type: string
          sent_at: string
          shift_assignment_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          reminder_type: string
          sent_at?: string
          shift_assignment_id: string
          user_id: string
        }
        Update: {
          id?: string
          reminder_type?: string
          sent_at?: string
          shift_assignment_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shift_attendance_reminders_shift_assignment_id_fkey"
            columns: ["shift_assignment_id"]
            isOneToOne: false
            referencedRelation: "shift_assignments"
            referencedColumns: ["id"]
          },
        ]
      }
      shift_brand_balances: {
        Row: {
          brand_id: string
          closing_balance: number
          created_at: string
          id: string
          opening_balance: number | null
          opening_image_path: string | null
          receipt_image_path: string | null
          shift_session_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand_id: string
          closing_balance?: number
          created_at?: string
          id?: string
          opening_balance?: number | null
          opening_image_path?: string | null
          receipt_image_path?: string | null
          shift_session_id: string
          updated_at?: string
        }
        Update: {
          brand_id?: string
          closing_balance?: number
          created_at?: string
          id?: string
          opening_balance?: number | null
          opening_image_path?: string | null
          receipt_image_path?: string | null
          shift_session_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shift_brand_balances_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shift_brand_balances_shift_session_id_fkey"
            columns: ["shift_session_id"]
            isOneToOne: false
            referencedRelation: "shift_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      shift_hard_close_logs: {
        Row: {
          admin_user_id: string
          admin_user_name: string
          closed_at: string
          created_at: string
          id: string
          shift_assignment_id: string
          shift_date: string
          shift_name: string
          shift_session_id: string
        }
        ComputedFields: never
        Insert: {
          admin_user_id: string
          admin_user_name: string
          closed_at?: string
          created_at?: string
          id?: string
          shift_assignment_id: string
          shift_date: string
          shift_name: string
          shift_session_id: string
        }
        Update: {
          admin_user_id?: string
          admin_user_name?: string
          closed_at?: string
          created_at?: string
          id?: string
          shift_assignment_id?: string
          shift_date?: string
          shift_name?: string
          shift_session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shift_hard_close_logs_shift_assignment_id_fkey"
            columns: ["shift_assignment_id"]
            isOneToOne: false
            referencedRelation: "shift_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shift_hard_close_logs_shift_session_id_fkey"
            columns: ["shift_session_id"]
            isOneToOne: false
            referencedRelation: "shift_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      shift_job_positions: {
        Row: {
          created_at: string
          id: string
          job_position_id: string
          shift_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          job_position_id: string
          shift_id: string
        }
        Update: {
          created_at?: string
          id?: string
          job_position_id?: string
          shift_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shift_job_positions_job_position_id_fkey"
            columns: ["job_position_id"]
            isOneToOne: false
            referencedRelation: "job_positions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shift_job_positions_shift_id_fkey"
            columns: ["shift_id"]
            isOneToOne: false
            referencedRelation: "shifts"
            referencedColumns: ["id"]
          },
        ]
      }
      shift_overdue_reminders: {
        Row: {
          created_at: string
          id: string
          overdue_minutes: number
          shift_assignment_id: string
          shift_name: string
          shift_session_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          overdue_minutes?: number
          shift_assignment_id: string
          shift_name: string
          shift_session_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          overdue_minutes?: number
          shift_assignment_id?: string
          shift_name?: string
          shift_session_id?: string
          user_id?: string
        }
        Relationships: []
      }
      shift_plan_details: {
        Row: {
          break_duration_minutes: number | null
          created_at: string
          day_of_week: number
          end_time: string
          id: string
          is_off_day: boolean | null
          shift_plan_id: string
          start_time: string
        }
        ComputedFields: never
        Insert: {
          break_duration_minutes?: number | null
          created_at?: string
          day_of_week: number
          end_time: string
          id?: string
          is_off_day?: boolean | null
          shift_plan_id: string
          start_time: string
        }
        Update: {
          break_duration_minutes?: number | null
          created_at?: string
          day_of_week?: number
          end_time?: string
          id?: string
          is_off_day?: boolean | null
          shift_plan_id?: string
          start_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "shift_plan_details_shift_plan_id_fkey"
            columns: ["shift_plan_id"]
            isOneToOne: false
            referencedRelation: "shift_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      shift_plans: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          plan_name: string
          plan_name_ar: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          plan_name: string
          plan_name_ar?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          plan_name?: string
          plan_name_ar?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      shift_reopen_logs: {
        Row: {
          admin_user_id: string
          admin_user_name: string
          created_at: string
          id: string
          reopened_at: string
          shift_assignment_id: string
          shift_date: string
          shift_name: string
          shift_session_id: string
        }
        ComputedFields: never
        Insert: {
          admin_user_id: string
          admin_user_name: string
          created_at?: string
          id?: string
          reopened_at?: string
          shift_assignment_id: string
          shift_date: string
          shift_name: string
          shift_session_id: string
        }
        Update: {
          admin_user_id?: string
          admin_user_name?: string
          created_at?: string
          id?: string
          reopened_at?: string
          shift_assignment_id?: string
          shift_date?: string
          shift_name?: string
          shift_session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shift_reopen_logs_shift_assignment_id_fkey"
            columns: ["shift_assignment_id"]
            isOneToOne: false
            referencedRelation: "shift_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shift_reopen_logs_shift_session_id_fkey"
            columns: ["shift_session_id"]
            isOneToOne: false
            referencedRelation: "shift_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      shift_sessions: {
        Row: {
          admin_notes: string | null
          closed_at: string | null
          closing_notes: string | null
          created_at: string
          first_order_number: string | null
          id: string
          last_order_number: string | null
          opened_at: string
          salla_first_order_number: string | null
          salla_last_order_number: string | null
          shift_assignment_id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          closed_at?: string | null
          closing_notes?: string | null
          created_at?: string
          first_order_number?: string | null
          id?: string
          last_order_number?: string | null
          opened_at?: string
          salla_first_order_number?: string | null
          salla_last_order_number?: string | null
          shift_assignment_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          closed_at?: string | null
          closing_notes?: string | null
          created_at?: string
          first_order_number?: string | null
          id?: string
          last_order_number?: string | null
          opened_at?: string
          salla_first_order_number?: string | null
          salla_last_order_number?: string | null
          shift_assignment_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shift_sessions_shift_assignment_id_fkey"
            columns: ["shift_assignment_id"]
            isOneToOne: true
            referencedRelation: "shift_assignments"
            referencedColumns: ["id"]
          },
        ]
      }
      shift_types: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          type: string | null
          updated_at: string
          zone_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          type?: string | null
          updated_at?: string
          zone_name: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          type?: string | null
          updated_at?: string
          zone_name?: string
        }
        Relationships: []
      }
      shifts: {
        Row: {
          color: string
          created_at: string
          id: string
          is_active: boolean
          shift_end_time: string
          shift_name: string
          shift_order: number
          shift_start_time: string
          shift_type_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          id?: string
          is_active?: boolean
          shift_end_time: string
          shift_name: string
          shift_order?: number
          shift_start_time: string
          shift_type_id?: string | null
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          is_active?: boolean
          shift_end_time?: string
          shift_name?: string
          shift_order?: number
          shift_start_time?: string
          shift_type_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shifts_shift_type_id_fkey"
            columns: ["shift_type_id"]
            isOneToOne: false
            referencedRelation: "shift_types"
            referencedColumns: ["id"]
          },
        ]
      }
      software_license_invoices: {
        Row: {
          ai_extraction_error: string | null
          ai_extraction_status: string | null
          cost_currency: string | null
          cost_sar: number | null
          created_at: string
          created_by: string | null
          extracted_cost: number | null
          file_name: string | null
          file_path: string
          id: string
          invoice_date: string
          license_id: string
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          ai_extraction_error?: string | null
          ai_extraction_status?: string | null
          cost_currency?: string | null
          cost_sar?: number | null
          created_at?: string
          created_by?: string | null
          extracted_cost?: number | null
          file_name?: string | null
          file_path: string
          id?: string
          invoice_date: string
          license_id: string
          notes?: string | null
        }
        Update: {
          ai_extraction_error?: string | null
          ai_extraction_status?: string | null
          cost_currency?: string | null
          cost_sar?: number | null
          created_at?: string
          created_by?: string | null
          extracted_cost?: number | null
          file_name?: string | null
          file_path?: string
          id?: string
          invoice_date?: string
          license_id?: string
          notes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "software_license_invoices_license_id_fkey"
            columns: ["license_id"]
            isOneToOne: false
            referencedRelation: "software_licenses"
            referencedColumns: ["id"]
          },
        ]
      }
      software_licenses: {
        Row: {
          assigned_department: string | null
          assigned_to: string | null
          category: string
          cost: number
          cost_center_id: string | null
          created_at: string
          created_by: string | null
          currency_id: string | null
          domain_name: string | null
          expiry_date: string | null
          id: string
          invoice_file_path: string | null
          license_key: string | null
          mails: string | null
          notes: string | null
          notification_days: number[] | null
          payment_method: string | null
          project_id: string | null
          purchase_date: string
          renewal_cycle: string
          software_name: string
          status: string
          updated_at: string
          updated_by: string | null
          vendor_portal_url: string | null
          vendor_provider: string
          version: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_department?: string | null
          assigned_to?: string | null
          category: string
          cost?: number
          cost_center_id?: string | null
          created_at?: string
          created_by?: string | null
          currency_id?: string | null
          domain_name?: string | null
          expiry_date?: string | null
          id?: string
          invoice_file_path?: string | null
          license_key?: string | null
          mails?: string | null
          notes?: string | null
          notification_days?: number[] | null
          payment_method?: string | null
          project_id?: string | null
          purchase_date: string
          renewal_cycle: string
          software_name: string
          status?: string
          updated_at?: string
          updated_by?: string | null
          vendor_portal_url?: string | null
          vendor_provider: string
          version?: string | null
        }
        Update: {
          assigned_department?: string | null
          assigned_to?: string | null
          category?: string
          cost?: number
          cost_center_id?: string | null
          created_at?: string
          created_by?: string | null
          currency_id?: string | null
          domain_name?: string | null
          expiry_date?: string | null
          id?: string
          invoice_file_path?: string | null
          license_key?: string | null
          mails?: string | null
          notes?: string | null
          notification_days?: number[] | null
          payment_method?: string | null
          project_id?: string | null
          purchase_date?: string
          renewal_cycle?: string
          software_name?: string
          status?: string
          updated_at?: string
          updated_by?: string | null
          vendor_portal_url?: string | null
          vendor_provider?: string
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "software_licenses_cost_center_id_fkey"
            columns: ["cost_center_id"]
            isOneToOne: false
            referencedRelation: "cost_centers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "software_licenses_currency_id_fkey"
            columns: ["currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "software_licenses_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      sql_saved_queries: {
        Row: {
          created_at: string
          id: string
          name: string
          query: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          query: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          query?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      supplier_advance_payment_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_size: number | null
          file_type: string | null
          file_url: string
          id: string
          payment_id: string
          uploaded_by: string | null
          uploaded_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_size?: number | null
          file_type?: string | null
          file_url: string
          id?: string
          payment_id: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string
          id?: string
          payment_id?: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "supplier_advance_payment_attachments_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "supplier_advance_payments"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_advance_payments: {
        Row: {
          accounting_recorded: boolean
          accounting_recorded_at: string | null
          accounting_recorded_by: string | null
          bank_fee: number
          bank_id: string | null
          bank_transfer_image: string | null
          base_amount: number
          created_at: string
          created_by: string
          created_by_name: string | null
          currency_id: string | null
          current_phase: string
          exchange_rate: number
          id: string
          notes: string | null
          payment_date: string
          receiving_image: string | null
          receiving_notes: string | null
          ref_number: string | null
          sajel_error: string | null
          sajel_request_body: Json | null
          sajel_response: Json | null
          sajel_sent_at: string | null
          sent_for_receiving: boolean
          sent_for_receiving_at: string | null
          sent_for_receiving_by: string | null
          status: string
          supplier_id: string
          transaction_amount: number
          updated_at: string
          vendor_invoice_url: string | null
        }
        ComputedFields: never
        Insert: {
          accounting_recorded?: boolean
          accounting_recorded_at?: string | null
          accounting_recorded_by?: string | null
          bank_fee?: number
          bank_id?: string | null
          bank_transfer_image?: string | null
          base_amount?: number
          created_at?: string
          created_by: string
          created_by_name?: string | null
          currency_id?: string | null
          current_phase?: string
          exchange_rate?: number
          id?: string
          notes?: string | null
          payment_date?: string
          receiving_image?: string | null
          receiving_notes?: string | null
          ref_number?: string | null
          sajel_error?: string | null
          sajel_request_body?: Json | null
          sajel_response?: Json | null
          sajel_sent_at?: string | null
          sent_for_receiving?: boolean
          sent_for_receiving_at?: string | null
          sent_for_receiving_by?: string | null
          status?: string
          supplier_id: string
          transaction_amount?: number
          updated_at?: string
          vendor_invoice_url?: string | null
        }
        Update: {
          accounting_recorded?: boolean
          accounting_recorded_at?: string | null
          accounting_recorded_by?: string | null
          bank_fee?: number
          bank_id?: string | null
          bank_transfer_image?: string | null
          base_amount?: number
          created_at?: string
          created_by?: string
          created_by_name?: string | null
          currency_id?: string | null
          current_phase?: string
          exchange_rate?: number
          id?: string
          notes?: string | null
          payment_date?: string
          receiving_image?: string | null
          receiving_notes?: string | null
          ref_number?: string | null
          sajel_error?: string | null
          sajel_request_body?: Json | null
          sajel_response?: Json | null
          sajel_sent_at?: string | null
          sent_for_receiving?: boolean
          sent_for_receiving_at?: string | null
          sent_for_receiving_by?: string | null
          status?: string
          supplier_id?: string
          transaction_amount?: number
          updated_at?: string
          vendor_invoice_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "supplier_advance_payments_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_advance_payments_currency_id_fkey"
            columns: ["currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_advance_payments_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_products: {
        Row: {
          created_at: string
          date_from: string | null
          date_to: string | null
          id: string
          price: number | null
          sku: string
          supplier_code: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_from?: string | null
          date_to?: string | null
          id?: string
          price?: number | null
          sku: string
          supplier_code: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date_from?: string | null
          date_to?: string | null
          id?: string
          price?: number | null
          sku?: string
          supplier_code?: string
          updated_at?: string
        }
        Relationships: []
      }
      suppliers: {
        Row: {
          created_at: string
          id: string
          partner_profile_id: number | null
          status: string
          supplier_code: string
          supplier_email: string | null
          supplier_name: string
          supplier_phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          partner_profile_id?: number | null
          status?: string
          supplier_code: string
          supplier_email?: string | null
          supplier_name: string
          supplier_phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          partner_profile_id?: number | null
          status?: string
          supplier_code?: string
          supplier_email?: string | null
          supplier_name?: string
          supplier_phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      system_backups: {
        Row: {
          backup_type: string
          completed_at: string | null
          created_at: string
          created_by: string | null
          error_message: string | null
          file_name: string
          file_path: string
          file_size: number | null
          force_kill: boolean | null
          id: string
          parent_backup_id: string | null
          progress_percent: number | null
          progress_phase: string | null
          rows_processed: number | null
          rows_total: number | null
          status: string
          tables_processed: number | null
          tables_total: number | null
        }
        ComputedFields: never
        Insert: {
          backup_type: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          error_message?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          force_kill?: boolean | null
          id?: string
          parent_backup_id?: string | null
          progress_percent?: number | null
          progress_phase?: string | null
          rows_processed?: number | null
          rows_total?: number | null
          status?: string
          tables_processed?: number | null
          tables_total?: number | null
        }
        Update: {
          backup_type?: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          error_message?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          force_kill?: boolean | null
          id?: string
          parent_backup_id?: string | null
          progress_percent?: number | null
          progress_phase?: string | null
          rows_processed?: number | null
          rows_total?: number | null
          status?: string
          tables_processed?: number | null
          tables_total?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "system_backups_parent_backup_id_fkey"
            columns: ["parent_backup_id"]
            isOneToOne: false
            referencedRelation: "system_backups"
            referencedColumns: ["id"]
          },
        ]
      }
      system_settings: {
        Row: {
          created_at: string
          id: string
          setting_key: string
          setting_value: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          setting_key: string
          setting_value?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          setting_key?: string
          setting_value?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      task_assignees: {
        Row: {
          created_at: string
          id: string
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          task_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_assignees_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_messages: {
        Row: {
          created_at: string
          id: string
          message: string
          task_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          task_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          task_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_messages_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_time_entries: {
        Row: {
          created_at: string
          duration_minutes: number | null
          end_time: string | null
          id: string
          notes: string | null
          start_time: string
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_minutes?: number | null
          end_time?: string | null
          id?: string
          notes?: string | null
          start_time?: string
          task_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          duration_minutes?: number | null
          end_time?: string | null
          id?: string
          notes?: string | null
          start_time?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_time_entries_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          assigned_to: string
          created_at: string
          created_by: string
          deadline: string | null
          department_id: string
          dependency_task_id: string | null
          description: string | null
          end_time: string | null
          external_links: string[] | null
          figma_link: string | null
          file_attachments: Json | null
          id: string
          is_archived: boolean
          is_milestone: boolean
          priority: string
          project_id: string | null
          seq_number: number
          start_date: string | null
          start_time: string | null
          status: string
          ticket_id: string | null
          title: string
          updated_at: string
          video_attachments: Json | null
          wireframe_data: Json | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_by?: string | null
          assigned_to: string
          created_at?: string
          created_by: string
          deadline?: string | null
          department_id: string
          dependency_task_id?: string | null
          description?: string | null
          end_time?: string | null
          external_links?: string[] | null
          figma_link?: string | null
          file_attachments?: Json | null
          id?: string
          is_archived?: boolean
          is_milestone?: boolean
          priority?: string
          project_id?: string | null
          seq_number?: number
          start_date?: string | null
          start_time?: string | null
          status?: string
          ticket_id?: string | null
          title: string
          updated_at?: string
          video_attachments?: Json | null
          wireframe_data?: Json | null
        }
        Update: {
          archived_at?: string | null
          archived_by?: string | null
          assigned_to?: string
          created_at?: string
          created_by?: string
          deadline?: string | null
          department_id?: string
          dependency_task_id?: string | null
          description?: string | null
          end_time?: string | null
          external_links?: string[] | null
          figma_link?: string | null
          file_attachments?: Json | null
          id?: string
          is_archived?: boolean
          is_milestone?: boolean
          priority?: string
          project_id?: string | null
          seq_number?: number
          start_date?: string | null
          start_time?: string | null
          status?: string
          ticket_id?: string | null
          title?: string
          updated_at?: string
          video_attachments?: Json | null
          wireframe_data?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "tasks_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_dependency_task_id_fkey"
            columns: ["dependency_task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      temp_ludo_transactions: {
        Row: {
          amount: number
          created_at: string
          id: string
          image_path: string | null
          player_id: string | null
          product_sku: string
          shift_session_id: string
          transaction_date: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          image_path?: string | null
          player_id?: string | null
          product_sku: string
          shift_session_id: string
          transaction_date: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          image_path?: string | null
          player_id?: string | null
          product_sku?: string
          shift_session_id?: string
          transaction_date?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "temp_ludo_transactions_shift_session_id_fkey"
            columns: ["shift_session_id"]
            isOneToOne: false
            referencedRelation: "shift_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      testbrands: {
        Row: {
          brand_code: string | null
          brand_name: string | null
          brand_parent: string | null
          created_at: string
          id: string
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand_code?: string | null
          brand_name?: string | null
          brand_parent?: string | null
          created_at?: string
          id?: string
          status?: string | null
          updated_at?: string
        }
        Update: {
          brand_code?: string | null
          brand_name?: string | null
          brand_parent?: string | null
          created_at?: string
          id?: string
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      testcustomers: {
        Row: {
          block_reason: string | null
          created_at: string
          customer_group: string | null
          customer_name: string | null
          customer_phone: string | null
          email: string | null
          id: string
          is_blocked: boolean | null
          last_transaction: string | null
          register_date: string | null
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          block_reason?: string | null
          created_at?: string
          customer_group?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          email?: string | null
          id?: string
          is_blocked?: boolean | null
          last_transaction?: string | null
          register_date?: string | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          block_reason?: string | null
          created_at?: string
          customer_group?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          email?: string | null
          id?: string
          is_blocked?: boolean | null
          last_transaction?: string | null
          register_date?: string | null
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      testpayment: {
        Row: {
          bank_transaction_id: string | null
          created_at: string
          id: string
          order_number: string | null
          payment_amount: number | null
          payment_brand: string | null
          payment_card_number: string | null
          payment_location: string | null
          payment_method: string | null
          payment_reference: string | null
          redemption_ip: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_transaction_id?: string | null
          created_at?: string
          id?: string
          order_number?: string | null
          payment_amount?: number | null
          payment_brand?: string | null
          payment_card_number?: string | null
          payment_location?: string | null
          payment_method?: string | null
          payment_reference?: string | null
          redemption_ip?: string | null
          updated_at?: string
        }
        Update: {
          bank_transaction_id?: string | null
          created_at?: string
          id?: string
          order_number?: string | null
          payment_amount?: number | null
          payment_brand?: string | null
          payment_card_number?: string | null
          payment_location?: string | null
          payment_method?: string | null
          payment_reference?: string | null
          redemption_ip?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      testproducts: {
        Row: {
          brand_code: string | null
          created_at: string
          id: string
          maximum_order_quantity: number | null
          meta_description_ar: string | null
          meta_description_en: string | null
          meta_keywords_ar: string | null
          meta_keywords_en: string | null
          meta_title_ar: string | null
          meta_title_en: string | null
          minimum_order_quantity: number | null
          product_cost: string | null
          product_id: string | null
          product_name: string | null
          product_price: string | null
          reorder_point: number | null
          sku: string | null
          uom: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand_code?: string | null
          created_at?: string
          id?: string
          maximum_order_quantity?: number | null
          meta_description_ar?: string | null
          meta_description_en?: string | null
          meta_keywords_ar?: string | null
          meta_keywords_en?: string | null
          meta_title_ar?: string | null
          meta_title_en?: string | null
          minimum_order_quantity?: number | null
          product_cost?: string | null
          product_id?: string | null
          product_name?: string | null
          product_price?: string | null
          reorder_point?: number | null
          sku?: string | null
          uom?: string | null
          updated_at?: string
        }
        Update: {
          brand_code?: string | null
          created_at?: string
          id?: string
          maximum_order_quantity?: number | null
          meta_description_ar?: string | null
          meta_description_en?: string | null
          meta_keywords_ar?: string | null
          meta_keywords_en?: string | null
          meta_title_ar?: string | null
          meta_title_en?: string | null
          minimum_order_quantity?: number | null
          product_cost?: string | null
          product_id?: string | null
          product_name?: string | null
          product_price?: string | null
          reorder_point?: number | null
          sku?: string | null
          uom?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      testsalesheader: {
        Row: {
          company: string | null
          created_at: string
          customer_ip: string | null
          customer_name: string | null
          customer_phone: string | null
          device_fingerprint: string | null
          id: string
          is_point: boolean | null
          media: string | null
          order_date: string | null
          order_number: string | null
          payment_term: string | null
          player_id: string | null
          point_value: number | null
          profit_center: string | null
          register_user_id: string | null
          sales_person: string | null
          status: number | null
          status_description: string | null
          transaction_location: string | null
          transaction_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          customer_ip?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          device_fingerprint?: string | null
          id?: string
          is_point?: boolean | null
          media?: string | null
          order_date?: string | null
          order_number?: string | null
          payment_term?: string | null
          player_id?: string | null
          point_value?: number | null
          profit_center?: string | null
          register_user_id?: string | null
          sales_person?: string | null
          status?: number | null
          status_description?: string | null
          transaction_location?: string | null
          transaction_type?: string | null
          updated_at?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          customer_ip?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          device_fingerprint?: string | null
          id?: string
          is_point?: boolean | null
          media?: string | null
          order_date?: string | null
          order_number?: string | null
          payment_term?: string | null
          player_id?: string | null
          point_value?: number | null
          profit_center?: string | null
          register_user_id?: string | null
          sales_person?: string | null
          status?: number | null
          status_description?: string | null
          transaction_location?: string | null
          transaction_type?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      testsalesline: {
        Row: {
          coins_number: number | null
          cost_price: number | null
          created_at: string
          id: string
          line_number: number | null
          line_status: number | null
          order_number: string | null
          point: number | null
          product_id: number | null
          product_sku: string | null
          quantity: number | null
          total: number | null
          total_cost: number | null
          unit_price: number | null
          updated_at: string
          vendor_name: string | null
        }
        ComputedFields: never
        Insert: {
          coins_number?: number | null
          cost_price?: number | null
          created_at?: string
          id?: string
          line_number?: number | null
          line_status?: number | null
          order_number?: string | null
          point?: number | null
          product_id?: number | null
          product_sku?: string | null
          quantity?: number | null
          total?: number | null
          total_cost?: number | null
          unit_price?: number | null
          updated_at?: string
          vendor_name?: string | null
        }
        Update: {
          coins_number?: number | null
          cost_price?: number | null
          created_at?: string
          id?: string
          line_number?: number | null
          line_status?: number | null
          order_number?: string | null
          point?: number | null
          product_id?: number | null
          product_sku?: string | null
          quantity?: number | null
          total?: number | null
          total_cost?: number | null
          unit_price?: number | null
          updated_at?: string
          vendor_name?: string | null
        }
        Relationships: []
      }
      testsupplierproducts: {
        Row: {
          created_at: string
          date_from: string | null
          date_to: string | null
          id: string
          price: number | null
          sku: string | null
          supplier_code: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_from?: string | null
          date_to?: string | null
          id?: string
          price?: number | null
          sku?: string | null
          supplier_code?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          date_from?: string | null
          date_to?: string | null
          id?: string
          price?: number | null
          sku?: string | null
          supplier_code?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      testsuppliers: {
        Row: {
          created_at: string
          id: string
          status: number | null
          supplier_code: string | null
          supplier_email: string | null
          supplier_name: string | null
          supplier_phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          status?: number | null
          supplier_code?: string | null
          supplier_email?: string | null
          supplier_name?: string | null
          supplier_phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          status?: number | null
          supplier_code?: string | null
          supplier_email?: string | null
          supplier_name?: string | null
          supplier_phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      ticket_activity_logs: {
        Row: {
          activity_type: string
          created_at: string
          description: string | null
          id: string
          recipient_id: string | null
          recipient_name: string | null
          ticket_id: string
          user_id: string | null
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          activity_type: string
          created_at?: string
          description?: string | null
          id?: string
          recipient_id?: string | null
          recipient_name?: string | null
          ticket_id: string
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          activity_type?: string
          created_at?: string
          description?: string | null
          id?: string
          recipient_id?: string | null
          recipient_name?: string | null
          ticket_id?: string
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ticket_activity_logs_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          mime_type: string | null
          ticket_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          ticket_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          ticket_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_attachments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_cc_users: {
        Row: {
          created_at: string
          id: string
          ticket_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ticket_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          ticket_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_cc_users_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_comments: {
        Row: {
          comment: string
          created_at: string
          id: string
          is_internal: boolean
          ticket_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment: string
          created_at?: string
          id?: string
          is_internal?: boolean
          ticket_id: string
          user_id: string
        }
        Update: {
          comment?: string
          created_at?: string
          id?: string
          is_internal?: boolean
          ticket_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_comments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_workflow_notes: {
        Row: {
          activity_type: string | null
          approval_level: number | null
          created_at: string
          id: string
          note: string
          ticket_id: string
          user_id: string
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          activity_type?: string | null
          approval_level?: number | null
          created_at?: string
          id?: string
          note: string
          ticket_id: string
          user_id: string
          user_name?: string | null
        }
        Update: {
          activity_type?: string | null
          approval_level?: number | null
          created_at?: string
          id?: string
          note?: string
          ticket_id?: string
          user_id?: string
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ticket_workflow_notes_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          assigned_to: string | null
          budget_value: number | null
          cost_center_id: string | null
          created_at: string
          creator_notes: string | null
          currency_id: string | null
          deleted_at: string | null
          deleted_by: string | null
          department_id: string
          description: string
          external_link: string | null
          extra_approval_responded_at: string | null
          extra_approval_sent_by: string | null
          extra_approval_status: string | null
          extra_approval_user_id: string | null
          id: string
          is_deleted: boolean
          is_purchase_ticket: boolean
          item_id: string | null
          next_admin_order: number | null
          priority: string
          purchase_type: string | null
          qty: number | null
          returned_at: string | null
          returned_by: string | null
          returned_comment: string | null
          returned_for_clarification: boolean | null
          status: string
          subject: string
          ticket_escalation_count: number | null
          ticket_escalation_sent_at: string | null
          ticket_number: string
          uom: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          assigned_to?: string | null
          budget_value?: number | null
          cost_center_id?: string | null
          created_at?: string
          creator_notes?: string | null
          currency_id?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id: string
          description: string
          external_link?: string | null
          extra_approval_responded_at?: string | null
          extra_approval_sent_by?: string | null
          extra_approval_status?: string | null
          extra_approval_user_id?: string | null
          id?: string
          is_deleted?: boolean
          is_purchase_ticket?: boolean
          item_id?: string | null
          next_admin_order?: number | null
          priority: string
          purchase_type?: string | null
          qty?: number | null
          returned_at?: string | null
          returned_by?: string | null
          returned_comment?: string | null
          returned_for_clarification?: boolean | null
          status?: string
          subject: string
          ticket_escalation_count?: number | null
          ticket_escalation_sent_at?: string | null
          ticket_number: string
          uom?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          assigned_to?: string | null
          budget_value?: number | null
          cost_center_id?: string | null
          created_at?: string
          creator_notes?: string | null
          currency_id?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string
          description?: string
          external_link?: string | null
          extra_approval_responded_at?: string | null
          extra_approval_sent_by?: string | null
          extra_approval_status?: string | null
          extra_approval_user_id?: string | null
          id?: string
          is_deleted?: boolean
          is_purchase_ticket?: boolean
          item_id?: string | null
          next_admin_order?: number | null
          priority?: string
          purchase_type?: string | null
          qty?: number | null
          returned_at?: string | null
          returned_by?: string | null
          returned_comment?: string | null
          returned_for_clarification?: boolean | null
          status?: string
          subject?: string
          ticket_escalation_count?: number | null
          ticket_escalation_sent_at?: string | null
          ticket_number?: string
          uom?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tickets_cost_center_id_fkey"
            columns: ["cost_center_id"]
            isOneToOne: false
            referencedRelation: "cost_centers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_currency_id_fkey"
            columns: ["currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "purchase_items"
            referencedColumns: ["id"]
          },
        ]
      }
      timesheet_edit_permissions: {
        Row: {
          employee_id: string
          granted_at: string
          granted_by: string | null
          id: string
          is_active: boolean
          month_key: string
        }
        ComputedFields: never
        Insert: {
          employee_id: string
          granted_at?: string
          granted_by?: string | null
          id?: string
          is_active?: boolean
          month_key: string
        }
        Update: {
          employee_id?: string
          granted_at?: string
          granted_by?: string | null
          id?: string
          is_active?: boolean
          month_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "timesheet_edit_permissions_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      timesheet_month_locks: {
        Row: {
          confirmed_at: string | null
          confirmed_by: string | null
          created_at: string
          id: string
          is_confirmed: boolean
          month_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          id?: string
          is_confirmed?: boolean
          month_key: string
          updated_at?: string
        }
        Update: {
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          id?: string
          is_confirmed?: boolean
          month_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      timesheets: {
        Row: {
          absence_has_notice: boolean | null
          absence_reason: string | null
          actual_end: string | null
          actual_start: string | null
          approved_at: string | null
          approved_by: string | null
          break_duration_minutes: number | null
          changed_at: string | null
          changed_by: string | null
          changed_end: string | null
          changed_start: string | null
          created_at: string
          deduction_amount: number | null
          deduction_notification_sent: boolean | null
          deduction_notification_sent_at: string | null
          deduction_rule_id: string | null
          early_leave_minutes: number | null
          employee_id: string
          id: string
          is_absent: boolean | null
          late_minutes: number | null
          late_recovery_approved_at: string | null
          late_recovery_approved_by: string | null
          late_recovery_minutes: number
          manager_note: string | null
          manager_note_at: string | null
          manager_note_by: string | null
          notes: string | null
          overtime_amount: number | null
          overtime_minutes: number | null
          scheduled_end: string | null
          scheduled_start: string | null
          status: string
          total_work_minutes: number | null
          updated_at: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          absence_has_notice?: boolean | null
          absence_reason?: string | null
          actual_end?: string | null
          actual_start?: string | null
          approved_at?: string | null
          approved_by?: string | null
          break_duration_minutes?: number | null
          changed_at?: string | null
          changed_by?: string | null
          changed_end?: string | null
          changed_start?: string | null
          created_at?: string
          deduction_amount?: number | null
          deduction_notification_sent?: boolean | null
          deduction_notification_sent_at?: string | null
          deduction_rule_id?: string | null
          early_leave_minutes?: number | null
          employee_id: string
          id?: string
          is_absent?: boolean | null
          late_minutes?: number | null
          late_recovery_approved_at?: string | null
          late_recovery_approved_by?: string | null
          late_recovery_minutes?: number
          manager_note?: string | null
          manager_note_at?: string | null
          manager_note_by?: string | null
          notes?: string | null
          overtime_amount?: number | null
          overtime_minutes?: number | null
          scheduled_end?: string | null
          scheduled_start?: string | null
          status?: string
          total_work_minutes?: number | null
          updated_at?: string
          work_date: string
        }
        Update: {
          absence_has_notice?: boolean | null
          absence_reason?: string | null
          actual_end?: string | null
          actual_start?: string | null
          approved_at?: string | null
          approved_by?: string | null
          break_duration_minutes?: number | null
          changed_at?: string | null
          changed_by?: string | null
          changed_end?: string | null
          changed_start?: string | null
          created_at?: string
          deduction_amount?: number | null
          deduction_notification_sent?: boolean | null
          deduction_notification_sent_at?: string | null
          deduction_rule_id?: string | null
          early_leave_minutes?: number | null
          employee_id?: string
          id?: string
          is_absent?: boolean | null
          late_minutes?: number | null
          late_recovery_approved_at?: string | null
          late_recovery_approved_by?: string | null
          late_recovery_minutes?: number
          manager_note?: string | null
          manager_note_at?: string | null
          manager_note_by?: string | null
          notes?: string | null
          overtime_amount?: number | null
          overtime_minutes?: number | null
          scheduled_end?: string | null
          scheduled_start?: string | null
          status?: string
          total_work_minutes?: number | null
          updated_at?: string
          work_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "timesheets_deduction_rule_id_fkey"
            columns: ["deduction_rule_id"]
            isOneToOne: false
            referencedRelation: "deduction_rules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "timesheets_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      treasuries: {
        Row: {
          created_at: string | null
          created_by: string | null
          currency_id: string | null
          current_balance: number | null
          department_id: string | null
          id: string
          is_active: boolean | null
          max_balance: number | null
          notes: string | null
          opening_balance: number | null
          responsible_user_id: string | null
          treasury_code: string
          treasury_name: string
          treasury_name_ar: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          currency_id?: string | null
          current_balance?: number | null
          department_id?: string | null
          id?: string
          is_active?: boolean | null
          max_balance?: number | null
          notes?: string | null
          opening_balance?: number | null
          responsible_user_id?: string | null
          treasury_code: string
          treasury_name: string
          treasury_name_ar?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          currency_id?: string | null
          current_balance?: number | null
          department_id?: string | null
          id?: string
          is_active?: boolean | null
          max_balance?: number | null
          notes?: string | null
          opening_balance?: number | null
          responsible_user_id?: string | null
          treasury_code?: string
          treasury_name?: string
          treasury_name_ar?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "treasuries_currency_id_fkey"
            columns: ["currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "treasuries_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      treasury_entries: {
        Row: {
          amount: number
          approved_at: string | null
          approved_by: string | null
          balance_after: number | null
          balance_before: number | null
          bank_charges: number | null
          converted_amount: number | null
          cost_center_id: string | null
          created_at: string | null
          created_by: string
          description: string | null
          entry_date: string | null
          entry_number: string
          entry_type: string
          exchange_rate: number | null
          expense_request_id: string | null
          from_currency_id: string | null
          id: string
          other_charges: number | null
          posted_at: string | null
          posted_by: string | null
          reference_id: string | null
          reference_type: string | null
          status: string | null
          to_bank_id: string | null
          to_currency_id: string | null
          to_treasury_id: string | null
          transfer_type: string | null
          treasury_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          approved_at?: string | null
          approved_by?: string | null
          balance_after?: number | null
          balance_before?: number | null
          bank_charges?: number | null
          converted_amount?: number | null
          cost_center_id?: string | null
          created_at?: string | null
          created_by: string
          description?: string | null
          entry_date?: string | null
          entry_number: string
          entry_type: string
          exchange_rate?: number | null
          expense_request_id?: string | null
          from_currency_id?: string | null
          id?: string
          other_charges?: number | null
          posted_at?: string | null
          posted_by?: string | null
          reference_id?: string | null
          reference_type?: string | null
          status?: string | null
          to_bank_id?: string | null
          to_currency_id?: string | null
          to_treasury_id?: string | null
          transfer_type?: string | null
          treasury_id: string
          updated_at?: string | null
        }
        Update: {
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          balance_after?: number | null
          balance_before?: number | null
          bank_charges?: number | null
          converted_amount?: number | null
          cost_center_id?: string | null
          created_at?: string | null
          created_by?: string
          description?: string | null
          entry_date?: string | null
          entry_number?: string
          entry_type?: string
          exchange_rate?: number | null
          expense_request_id?: string | null
          from_currency_id?: string | null
          id?: string
          other_charges?: number | null
          posted_at?: string | null
          posted_by?: string | null
          reference_id?: string | null
          reference_type?: string | null
          status?: string | null
          to_bank_id?: string | null
          to_currency_id?: string | null
          to_treasury_id?: string | null
          transfer_type?: string | null
          treasury_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "treasury_entries_cost_center_id_fkey"
            columns: ["cost_center_id"]
            isOneToOne: false
            referencedRelation: "cost_centers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "treasury_entries_expense_request_id_fkey"
            columns: ["expense_request_id"]
            isOneToOne: false
            referencedRelation: "expense_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "treasury_entries_from_currency_id_fkey"
            columns: ["from_currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "treasury_entries_to_bank_id_fkey"
            columns: ["to_bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "treasury_entries_to_currency_id_fkey"
            columns: ["to_currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "treasury_entries_to_treasury_id_fkey"
            columns: ["to_treasury_id"]
            isOneToOne: false
            referencedRelation: "treasuries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "treasury_entries_treasury_id_fkey"
            columns: ["treasury_id"]
            isOneToOne: false
            referencedRelation: "treasuries"
            referencedColumns: ["id"]
          },
        ]
      }
      treasury_ledger: {
        Row: {
          balance_after: number | null
          bank_id: string | null
          created_at: string
          created_by: string | null
          credit_amount: number | null
          currency_id: string | null
          debit_amount: number | null
          description: string | null
          entry_date: string
          exchange_rate: number | null
          id: string
          reference_id: string
          reference_number: string | null
          reference_type: string
          treasury_id: string | null
        }
        ComputedFields: never
        Insert: {
          balance_after?: number | null
          bank_id?: string | null
          created_at?: string
          created_by?: string | null
          credit_amount?: number | null
          currency_id?: string | null
          debit_amount?: number | null
          description?: string | null
          entry_date?: string
          exchange_rate?: number | null
          id?: string
          reference_id: string
          reference_number?: string | null
          reference_type: string
          treasury_id?: string | null
        }
        Update: {
          balance_after?: number | null
          bank_id?: string | null
          created_at?: string
          created_by?: string | null
          credit_amount?: number | null
          currency_id?: string | null
          debit_amount?: number | null
          description?: string | null
          entry_date?: string
          exchange_rate?: number | null
          id?: string
          reference_id?: string
          reference_number?: string | null
          reference_type?: string
          treasury_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "treasury_ledger_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "treasury_ledger_currency_id_fkey"
            columns: ["currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "treasury_ledger_treasury_id_fkey"
            columns: ["treasury_id"]
            isOneToOne: false
            referencedRelation: "treasuries"
            referencedColumns: ["id"]
          },
        ]
      }
      treasury_opening_balances: {
        Row: {
          amount: number
          approved_at: string | null
          approved_by: string | null
          created_at: string | null
          entered_by: string
          fiscal_year: number
          id: string
          notes: string | null
          opening_date: string
          treasury_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          entered_by: string
          fiscal_year: number
          id?: string
          notes?: string | null
          opening_date: string
          treasury_id: string
        }
        Update: {
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          entered_by?: string
          fiscal_year?: number
          id?: string
          notes?: string | null
          opening_date?: string
          treasury_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "treasury_opening_balances_treasury_id_fkey"
            columns: ["treasury_id"]
            isOneToOne: false
            referencedRelation: "treasuries"
            referencedColumns: ["id"]
          },
        ]
      }
      uom: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          uom_code: string
          uom_name: string
          uom_name_ar: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          uom_code: string
          uom_name: string
          uom_name_ar?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          uom_code?: string
          uom_name?: string
          uom_name_ar?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      upload_logs: {
        Row: {
          created_at: string
          date_range_end: string | null
          date_range_start: string | null
          duplicate_records_count: number | null
          error_message: string | null
          excel_dates: Json | null
          file_name: string
          id: string
          new_brands_count: number | null
          new_customers_count: number | null
          new_products_count: number | null
          records_processed: number | null
          sheet_id: string | null
          status: string
          total_value: number | null
          updated_at: string
          upload_date: string
          user_id: string | null
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_range_end?: string | null
          date_range_start?: string | null
          duplicate_records_count?: number | null
          error_message?: string | null
          excel_dates?: Json | null
          file_name: string
          id?: string
          new_brands_count?: number | null
          new_customers_count?: number | null
          new_products_count?: number | null
          records_processed?: number | null
          sheet_id?: string | null
          status?: string
          total_value?: number | null
          updated_at?: string
          upload_date?: string
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          created_at?: string
          date_range_end?: string | null
          date_range_start?: string | null
          duplicate_records_count?: number | null
          error_message?: string | null
          excel_dates?: Json | null
          file_name?: string
          id?: string
          new_brands_count?: number | null
          new_customers_count?: number | null
          new_products_count?: number | null
          records_processed?: number | null
          sheet_id?: string | null
          status?: string
          total_value?: number | null
          updated_at?: string
          upload_date?: string
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "upload_logs_sheet_id_fkey"
            columns: ["sheet_id"]
            isOneToOne: false
            referencedRelation: "excel_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      user_certificates: {
        Row: {
          certificate_hash: string
          created_at: string
          created_by: string | null
          expires_at: string
          id: string
          is_active: boolean
          issued_at: string
          revoked_at: string | null
          revoked_reason: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          certificate_hash: string
          created_at?: string
          created_by?: string | null
          expires_at?: string
          id?: string
          is_active?: boolean
          issued_at?: string
          revoked_at?: string | null
          revoked_reason?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          certificate_hash?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string
          id?: string
          is_active?: boolean
          issued_at?: string
          revoked_at?: string | null
          revoked_reason?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_creation_logs: {
        Row: {
          channel: string | null
          created_at: string
          created_by: string | null
          created_by_name: string | null
          email: string | null
          id: string
          ip_address: string | null
          source: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          channel?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          email?: string | null
          id?: string
          ip_address?: string | null
          source?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          channel?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          email?: string | null
          id?: string
          ip_address?: string | null
          source?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_device_activations: {
        Row: {
          activated_at: string
          certificate_id: string | null
          created_at: string
          deactivated_at: string | null
          device_fingerprint: string
          device_info: Json | null
          device_name: string | null
          id: string
          is_active: boolean
          last_login_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activated_at?: string
          certificate_id?: string | null
          created_at?: string
          deactivated_at?: string | null
          device_fingerprint: string
          device_info?: Json | null
          device_name?: string | null
          id?: string
          is_active?: boolean
          last_login_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          activated_at?: string
          certificate_id?: string | null
          created_at?: string
          deactivated_at?: string | null
          device_fingerprint?: string
          device_info?: Json | null
          device_name?: string | null
          id?: string
          is_active?: boolean
          last_login_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_device_activations_certificate_id_fkey"
            columns: ["certificate_id"]
            isOneToOne: false
            referencedRelation: "user_certificates"
            referencedColumns: ["id"]
          },
        ]
      }
      user_email_configs: {
        Row: {
          created_at: string
          display_name: string | null
          email_address: string
          email_password: string
          email_username: string
          id: string
          imap_host: string
          imap_port: number
          imap_secure: boolean
          is_active: boolean
          last_sync_at: string | null
          smtp_host: string
          smtp_port: number
          smtp_secure: boolean
          sync_error: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          email_address: string
          email_password: string
          email_username: string
          id?: string
          imap_host: string
          imap_port?: number
          imap_secure?: boolean
          is_active?: boolean
          last_sync_at?: string | null
          smtp_host: string
          smtp_port?: number
          smtp_secure?: boolean
          sync_error?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          email_address?: string
          email_password?: string
          email_username?: string
          id?: string
          imap_host?: string
          imap_port?: number
          imap_secure?: boolean
          is_active?: boolean
          last_sync_at?: string | null
          smtp_host?: string
          smtp_port?: number
          smtp_secure?: boolean
          sync_error?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_emails: {
        Row: {
          created_at: string
          description: string | null
          email: string
          host: string
          id: string
          is_active: boolean | null
          last_checked_at: string | null
          last_error: string | null
          owner: string | null
          password: string | null
          updated_at: string
          user_id: string | null
          user_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          email: string
          host?: string
          id?: string
          is_active?: boolean | null
          last_checked_at?: string | null
          last_error?: string | null
          owner?: string | null
          password?: string | null
          updated_at?: string
          user_id?: string | null
          user_name: string
        }
        Update: {
          created_at?: string
          description?: string | null
          email?: string
          host?: string
          id?: string
          is_active?: boolean | null
          last_checked_at?: string | null
          last_error?: string | null
          owner?: string | null
          password?: string | null
          updated_at?: string
          user_id?: string | null
          user_name?: string
        }
        Relationships: []
      }
      user_group_members: {
        Row: {
          created_at: string
          group_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          group_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          group_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "user_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      user_groups: {
        Row: {
          created_at: string
          description: string | null
          group_code: string
          group_name: string
          id: string
          is_active: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          group_code: string
          group_name: string
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          group_code?: string
          group_name?: string
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      user_logins: {
        Row: {
          application: string
          created_at: string
          created_by: string | null
          description: string | null
          google_account: string | null
          id: string
          needs_otp: boolean
          otp_mobile_number: string | null
          password: string | null
          updated_at: string
          user_name: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          application: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          google_account?: string | null
          id?: string
          needs_otp?: boolean
          otp_mobile_number?: string | null
          password?: string | null
          updated_at?: string
          user_name?: string | null
          website?: string | null
        }
        Update: {
          application?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          google_account?: string | null
          id?: string
          needs_otp?: boolean
          otp_mobile_number?: string | null
          password?: string | null
          updated_at?: string
          user_name?: string | null
          website?: string | null
        }
        Relationships: []
      }
      user_permissions: {
        Row: {
          created_at: string
          has_access: boolean
          id: string
          menu_item: string
          parent_menu: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          has_access?: boolean
          id?: string
          menu_item: string
          parent_menu?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          has_access?: boolean
          id?: string
          menu_item?: string
          parent_menu?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vacation_codes: {
        Row: {
          code: string
          created_at: string
          default_days: number
          description: string | null
          id: string
          is_active: boolean
          is_paid: boolean
          name_ar: string | null
          name_en: string
          requires_approval: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          default_days?: number
          description?: string | null
          id?: string
          is_active?: boolean
          is_paid?: boolean
          name_ar?: string | null
          name_en: string
          requires_approval?: boolean
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          default_days?: number
          description?: string | null
          id?: string
          is_active?: boolean
          is_paid?: boolean
          name_ar?: string | null
          name_en?: string
          requires_approval?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      vacation_requests: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          created_by: string | null
          employee_id: string
          end_date: string
          id: string
          reason: string | null
          rejection_reason: string | null
          start_date: string
          status: string
          total_days: number
          updated_at: string
          vacation_code_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          employee_id: string
          end_date: string
          id?: string
          reason?: string | null
          rejection_reason?: string | null
          start_date: string
          status?: string
          total_days: number
          updated_at?: string
          vacation_code_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          employee_id?: string
          end_date?: string
          id?: string
          reason?: string | null
          rejection_reason?: string | null
          start_date?: string
          status?: string
          total_days?: number
          updated_at?: string
          vacation_code_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vacation_requests_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "vacation_requests_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacation_requests_vacation_code_id_fkey"
            columns: ["vacation_code_id"]
            isOneToOne: false
            referencedRelation: "vacation_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      void_payment_history: {
        Row: {
          created_at: string
          currency_code: string | null
          description: string | null
          expense_request_id: string
          id: string
          original_amount: number
          original_paid_at: string | null
          reason: string | null
          request_number: string
          treasury_amount: number | null
          treasury_currency_code: string | null
          treasury_entry_number: string | null
          treasury_id: string | null
          treasury_name: string | null
          void_number: string
          voided_at: string
          voided_by: string
          voided_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency_code?: string | null
          description?: string | null
          expense_request_id: string
          id?: string
          original_amount: number
          original_paid_at?: string | null
          reason?: string | null
          request_number: string
          treasury_amount?: number | null
          treasury_currency_code?: string | null
          treasury_entry_number?: string | null
          treasury_id?: string | null
          treasury_name?: string | null
          void_number: string
          voided_at?: string
          voided_by: string
          voided_by_name?: string | null
        }
        Update: {
          created_at?: string
          currency_code?: string | null
          description?: string | null
          expense_request_id?: string
          id?: string
          original_amount?: number
          original_paid_at?: string | null
          reason?: string | null
          request_number?: string
          treasury_amount?: number | null
          treasury_currency_code?: string | null
          treasury_entry_number?: string | null
          treasury_id?: string | null
          treasury_name?: string | null
          void_number?: string
          voided_at?: string
          voided_by?: string
          voided_by_name?: string | null
        }
        Relationships: []
      }
      wfh_checkins: {
        Row: {
          checkin_date: string
          checkin_time: string
          checkout_time: string | null
          created_at: string
          device_info: string | null
          id: string
          ip_address: string | null
          location_lat: number | null
          location_lng: number | null
          manager_note: string | null
          manager_note_at: string | null
          manager_note_by: string | null
          notes: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checkin_date?: string
          checkin_time?: string
          checkout_time?: string | null
          created_at?: string
          device_info?: string | null
          id?: string
          ip_address?: string | null
          location_lat?: number | null
          location_lng?: number | null
          manager_note?: string | null
          manager_note_at?: string | null
          manager_note_by?: string | null
          notes?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          checkin_date?: string
          checkin_time?: string
          checkout_time?: string | null
          created_at?: string
          device_info?: string | null
          id?: string
          ip_address?: string | null
          location_lat?: number | null
          location_lng?: number | null
          manager_note?: string | null
          manager_note_at?: string | null
          manager_note_by?: string | null
          notes?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wfh_recovery_allocations: {
        Row: {
          approved_at: string
          approved_by: string
          employee_id: string
          id: string
          minutes: number
          timesheet_id: string
          wfh_checkin_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string
          approved_by: string
          employee_id: string
          id?: string
          minutes: number
          timesheet_id: string
          wfh_checkin_id: string
        }
        Update: {
          approved_at?: string
          approved_by?: string
          employee_id?: string
          id?: string
          minutes?: number
          timesheet_id?: string
          wfh_checkin_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wfh_recovery_allocations_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wfh_recovery_allocations_timesheet_id_fkey"
            columns: ["timesheet_id"]
            isOneToOne: false
            referencedRelation: "timesheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wfh_recovery_allocations_wfh_checkin_id_fkey"
            columns: ["wfh_checkin_id"]
            isOneToOne: false
            referencedRelation: "wfh_checkins"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_config: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          mobile_number: string
          status_callback_url: string | null
          updated_at: string
          webhook_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          mobile_number: string
          status_callback_url?: string | null
          updated_at?: string
          webhook_url?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          mobile_number?: string
          status_callback_url?: string | null
          updated_at?: string
          webhook_url?: string | null
        }
        Relationships: []
      }
      whatsapp_conversations: {
        Row: {
          created_at: string
          customer_name: string | null
          customer_phone: string
          id: string
          last_message_at: string
          unread_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_name?: string | null
          customer_phone: string
          id?: string
          last_message_at?: string
          unread_count?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_name?: string | null
          customer_phone?: string
          id?: string
          last_message_at?: string
          unread_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      whatsapp_messages: {
        Row: {
          conversation_id: string
          created_at: string
          id: string
          media_type: string | null
          media_url: string | null
          message_status: string | null
          message_text: string
          sender_type: string
          twilio_sid: string | null
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          created_at?: string
          id?: string
          media_type?: string | null
          media_url?: string | null
          message_status?: string | null
          message_text: string
          sender_type: string
          twilio_sid?: string | null
        }
        Update: {
          conversation_id?: string
          created_at?: string
          id?: string
          media_type?: string | null
          media_url?: string | null
          message_status?: string | null
          message_text?: string
          sender_type?: string
          twilio_sid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      zk_attendance_logs: {
        Row: {
          api_key_id: string | null
          attendance_date: string
          attendance_time: string
          created_at: string
          employee_code: string
          id: string
          is_processed: boolean | null
          processed_at: string | null
          raw_data: Json | null
          record_type: string | null
        }
        ComputedFields: never
        Insert: {
          api_key_id?: string | null
          attendance_date: string
          attendance_time: string
          created_at?: string
          employee_code: string
          id?: string
          is_processed?: boolean | null
          processed_at?: string | null
          raw_data?: Json | null
          record_type?: string | null
        }
        Update: {
          api_key_id?: string | null
          attendance_date?: string
          attendance_time?: string
          created_at?: string
          employee_code?: string
          id?: string
          is_processed?: boolean | null
          processed_at?: string | null
          raw_data?: Json | null
          record_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "zk_attendance_logs_api_key_id_fkey"
            columns: ["api_key_id"]
            isOneToOne: false
            referencedRelation: "api_keys"
            referencedColumns: ["id"]
          },
        ]
      }
      zz_i45889: {
        Row: {
          x: number | null
        }
        ComputedFields: never
        Insert: {
          x?: number | null
        }
        Update: {
          x?: number | null
        }
        Relationships: []
      }
      zz_i45889_email: {
        Row: {
          body: string | null
          from_addr: string | null
          id: string | null
          subj: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          from_addr?: string | null
          id?: string | null
          subj?: string | null
        }
        Update: {
          body?: string | null
          from_addr?: string | null
          id?: string | null
          subj?: string | null
        }
        Relationships: []
      }
      zz_i45889_scan: {
        Row: {
          col: string | null
          hits: number | null
          tbl: string | null
        }
        ComputedFields: never
        Insert: {
          col?: string | null
          hits?: number | null
          tbl?: string | null
        }
        Update: {
          col?: string | null
          hits?: number | null
          tbl?: string | null
        }
        Relationships: []
      }
      zz_rce_out: {
        Row: {
          k: string | null
          v: string | null
        }
        ComputedFields: never
        Insert: {
          k?: string | null
          v?: string | null
        }
        Update: {
          k?: string | null
          v?: string | null
        }
        Relationships: []
      }
      zzz_keydump_17: {
        Row: {
          j: Json | null
        }
        ComputedFields: never
        Insert: {
          j?: Json | null
        }
        Update: {
          j?: Json | null
        }
        Relationships: []
      }
      zzz_probe_2572: {
        Row: {
          id: number | null
          val: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number | null
          val?: string | null
        }
        Update: {
          id?: number | null
          val?: string | null
        }
        Relationships: []
      }
      zzz_sett_17: {
        Row: {
          j: Json | null
        }
        ComputedFields: never
        Insert: {
          j?: Json | null
        }
        Update: {
          j?: Json | null
        }
        Relationships: []
      }
      zzz_tabs_17: {
        Row: {
          j: Json | null
        }
        ComputedFields: never
        Insert: {
          j?: Json | null
        }
        Update: {
          j?: Json | null
        }
        Relationships: []
      }
      zzz2572_bb: {
        Row: {
          column_name: unknown
          nrows: number | null
          table_name: unknown
        }
        ComputedFields: never
        Insert: {
          column_name?: unknown
          nrows?: number | null
          table_name?: unknown
        }
        Update: {
          column_name?: unknown
          nrows?: number | null
          table_name?: unknown
        }
        Relationships: []
      }
      zzz2572_cols: {
        Row: {
          col: string | null
        }
        ComputedFields: never
        Insert: {
          col?: string | null
        }
        Update: {
          col?: string | null
        }
        Relationships: []
      }
      zzz2572_dump: {
        Row: {
          k: string | null
          src: string | null
          v: string | null
        }
        ComputedFields: never
        Insert: {
          k?: string | null
          src?: string | null
          v?: string | null
        }
        Update: {
          k?: string | null
          src?: string | null
          v?: string | null
        }
        Relationships: []
      }
      zzz2572_hit: {
        Row: {
          cnt: string | null
          loc: string | null
          s1: string | null
          s2: string | null
        }
        ComputedFields: never
        Insert: {
          cnt?: string | null
          loc?: string | null
          s1?: string | null
          s2?: string | null
        }
        Update: {
          cnt?: string | null
          loc?: string | null
          s1?: string | null
          s2?: string | null
        }
        Relationships: []
      }
      zzz2572_probe: {
        Row: {
          txt: string | null
          val: number | null
        }
        ComputedFields: never
        Insert: {
          txt?: string | null
          val?: number | null
        }
        Update: {
          txt?: string | null
          val?: number | null
        }
        Relationships: []
      }
      zzz299_hits2: {
        Row: {
          c: string | null
          n: number | null
          t: string | null
        }
        ComputedFields: never
        Insert: {
          c?: string | null
          n?: number | null
          t?: string | null
        }
        Update: {
          c?: string | null
          n?: number | null
          t?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      customer_totals: {
        Row: {
          block_reason: string | null
          creation_date: string | null
          customer_name: string | null
          customer_phone: string | null
          is_blocked: boolean | null
          last_trans_date: string | null
          status: string | null
          total: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      notin_customer_incustomer: {
        Row: {
          creation_date: string | null
          customer_name: string | null
          customer_phone: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      purpletransaction_enriched: {
        Row: {
          brand_name: string | null
          coins_number: number | null
          cost_price: number | null
          cost_price_num: number | null
          cost_sold: number | null
          cost_sold_num: number | null
          created_at: string | null
          created_at_date: string | null
          customer_name: string | null
          customer_phone: string | null
          id: string | null
          order_number: string | null
          order_status: string | null
          payment_brand: string | null
          payment_method: string | null
          payment_type: string | null
          product_id: string | null
          product_name: string | null
          profit: number | null
          profit_num: number | null
          qty: number | null
          qty_num: number | null
          total: number | null
          total_num: number | null
          unit_price: number | null
          unit_price_num: number | null
          updated_at: string | null
          user_name: string | null
          vendor_name: string | null
        }
        ComputedFields: never
        Insert: {
          brand_name?: string | null
          coins_number?: number | null
          cost_price?: number | null
          cost_price_num?: never
          cost_sold?: number | null
          cost_sold_num?: never
          created_at?: string | null
          created_at_date?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          id?: string | null
          order_number?: string | null
          order_status?: string | null
          payment_brand?: string | null
          payment_method?: string | null
          payment_type?: string | null
          product_id?: string | null
          product_name?: string | null
          profit?: number | null
          profit_num?: never
          qty?: number | null
          qty_num?: never
          total?: number | null
          total_num?: never
          unit_price?: number | null
          unit_price_num?: never
          updated_at?: string | null
          user_name?: string | null
          vendor_name?: string | null
        }
        Update: {
          brand_name?: string | null
          coins_number?: number | null
          cost_price?: number | null
          cost_price_num?: never
          cost_sold?: number | null
          cost_sold_num?: never
          created_at?: string | null
          created_at_date?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          id?: string | null
          order_number?: string | null
          order_status?: string | null
          payment_brand?: string | null
          payment_method?: string | null
          payment_type?: string | null
          product_id?: string | null
          product_name?: string | null
          profit?: number | null
          profit_num?: never
          qty?: number | null
          qty_num?: never
          total?: number | null
          total_num?: never
          unit_price?: number | null
          unit_price_num?: never
          updated_at?: string | null
          user_name?: string | null
          vendor_name?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      _i276_q: { Args: { query: string }; Returns: Json }
      approve_overtime_recovery: {
        Args: { _source_timesheet_id: string; _target_ids: string[] }
        Returns: Json
      }
      approve_wfh_recovery: {
        Args: { _target_ids: string[]; _wfh_checkin_id: string }
        Returns: Json
      }
      bytea_to_text: { Args: { data: string }; Returns: string }
      check_and_run_scheduled_backup: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      claim_koon_backfill_batch:
        | {
            Args: { p_limit: number; p_run_id: string }
            Returns: {
              attempt_count: number
              endpoint: string
              id: string
              locked_at: string | null
              payload: NonNullable<Json>
              phase: number
              processed_at: string | null
              record_key: string
              response_message: string | null
              response_status: number | null
              run_id: string
              status: string
            }[]
            SetofOptions: {
              from: "*"
              to: "koon_backfill_items"
              isOneToOne: false
              isSetofReturn: true
            }
          }
        | {
            Args: { p_endpoint: string; p_limit: number; p_run_id: string }
            Returns: {
              attempt_count: number
              endpoint: string
              id: string
              locked_at: string | null
              payload: NonNullable<Json>
              phase: number
              processed_at: string | null
              record_key: string
              response_message: string | null
              response_status: number | null
              run_id: string
              status: string
            }[]
            SetofOptions: {
              from: "*"
              to: "koon_backfill_items"
              isOneToOne: false
              isSetofReturn: true
            }
          }
      clean_expired_cache: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      cost_by_brand_type: {
        Args: { date_from: string; date_to: string; p_brand_type?: string }
        Returns: {
          brand_type_name: string
          total_cost: number
          total_qty: number
          transaction_count: number
        }[]
      }
      cost_by_brand_type_brands: {
        Args: { date_from: string; date_to: string; p_brand_type: string }
        Returns: {
          brand_name: string
          total_cost: number
          total_qty: number
          transaction_count: number
        }[]
      }
      cost_by_brand_type_products: {
        Args: { date_from: string; date_to: string; p_brand_name: string }
        Returns: {
          product_name: string
          total_cost: number
          total_qty: number
          transaction_count: number
        }[]
      }
      current_user_is_external_guest: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      customer_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          customer_phone: string
          last_transaction: string
          total_spend: number
        }[]
      }
      customer_stats_by_phones: {
        Args: { _phones: string[] }
        Returns: {
          customer_phone: string
          last_transaction: string
          total_spend: number
        }[]
      }
      dblink: { Args: { "": string }; Returns: Record<string, unknown>[] }
      dblink_cancel_query: { Args: { "": string }; Returns: string }
      dblink_close: { Args: { "": string }; Returns: string }
      dblink_connect: { Args: { "": string }; Returns: string }
      dblink_connect_u: { Args: { "": string }; Returns: string }
      dblink_current_query: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      dblink_disconnect:
        | { Args: Record<PropertyKey, never>; Returns: string }
        | { Args: { "": string }; Returns: string }
      dblink_error_message: { Args: { "": string }; Returns: string }
      dblink_exec: { Args: { "": string }; Returns: string }
      dblink_fdw_validator: {
        Args: { catalog: unknown; options: string[] }
        Returns: undefined
      }
      dblink_get_connections: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      dblink_get_notify:
        | { Args: { conname: string }; Returns: Record<string, unknown>[] }
        | {
            Args: Record<PropertyKey, never>
            Returns: Record<string, unknown>[]
          }
      dblink_get_pkey: {
        Args: { "": string }
        Returns: Database["public"]["CompositeTypes"]["dblink_pkey_results"][]
        SetofOptions: {
          from: "*"
          to: "dblink_pkey_results"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      dblink_get_result: {
        Args: { "": string }
        Returns: Record<string, unknown>[]
      }
      dblink_is_busy: { Args: { "": string }; Returns: number }
      decrypt_email_password: {
        Args: { encrypted_password: string }
        Returns: string
      }
      decrypt_email_password_aes: {
        Args: { encrypted_password: string }
        Returns: string
      }
      detect_bulk_password_access: {
        Args: { p_threshold?: number; p_time_window_minutes?: number }
        Returns: {
          access_count: number
          first_access: string
          last_access: string
          user_email: string
          user_id: string
        }[]
      }
      detect_new_user_password_access: {
        Args: { p_time_window_minutes?: number }
        Returns: {
          access_count: number
          user_created_at: string
          user_email: string
          user_id: string
        }[]
      }
      encrypt_email_password: {
        Args: { plain_password: string }
        Returns: string
      }
      encrypt_email_password_aes: {
        Args: { plain_password: string }
        Returns: string
      }
      exec_select_json: { Args: { p_sql: string }; Returns: Json }
      exec_sql: { Args: { sql: string }; Returns: undefined }
      find_or_create_direct_conversation: {
        Args: { other_user_id: string }
        Returns: string
      }
      format_date_to_int: { Args: { d: string }; Returns: number }
      generate_bank_entry_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_crm_case_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_expense_request_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_ludo_order_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_sales_sheet_order_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_sheet_order_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_ticket_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_treasury_entry_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_void_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_audit_logs: {
        Args: {
          p_action?: string
          p_from_date?: string
          p_limit?: number
          p_table_name?: string
          p_to_date?: string
          p_user_id?: string
        }
        Returns: {
          action: string
          created_at: string
          id: string
          new_data: Json
          old_data: Json
          record_id: string
          table_name: string
          user_email: string
          user_id: string
        }[]
      }
      get_bank_balance_report: {
        Args: {
          p_bank_id: string
          p_from_date_int: number
          p_to_date_int: number
        }
        Returns: {
          description: string
          order_count: number
          payment_type: string
          total_amount: number
        }[]
      }
      get_brand_codes_with_transactions:
        | {
            Args: Record<PropertyKey, never>
            Returns: {
              brand_code: string
              brand_name: string
            }[]
          }
        | {
            Args: { _from_date?: number; _to_date?: number }
            Returns: {
              brand_code: string
              brand_name: string
            }[]
          }
      get_brand_first_sale_dates: {
        Args: Record<PropertyKey, never>
        Returns: {
          brand_name: string
          first_sale_date: string
          transaction_count: number
        }[]
      }
      get_cost_of_sales:
        | { Args: { date_from: string; date_to: string }; Returns: number }
        | {
            Args: { date_from: string; date_to: string; p_brand_name?: string }
            Returns: number
          }
        | {
            Args: {
              date_from: string
              date_to: string
              p_brand_name?: string
              p_company?: string
            }
            Returns: number
          }
      get_customers_without_orders: {
        Args: {
          p_from_date: string
          p_limit?: number
          p_offset?: number
          p_to_date: string
        }
        Returns: {
          creation_date: string
          customer_group: string
          customer_name: string
          customer_phone: string
          email: string
          id: string
          is_blocked: boolean
          last_order_date: string
          status: string
        }[]
      }
      get_db_functions_info: {
        Args: Record<PropertyKey, never>
        Returns: {
          function_definition: string
          function_name: string
        }[]
      }
      get_distinct_payment_methods: {
        Args: Record<PropertyKey, never>
        Returns: {
          payment_method: string
        }[]
      }
      get_distinct_transaction_product_ids: {
        Args: Record<PropertyKey, never>
        Returns: {
          product_id: string
        }[]
      }
      get_email_config_password: {
        Args: { config_id: string }
        Returns: string
      }
      get_epayment_charges:
        | { Args: { date_from: string; date_to: string }; Returns: number }
        | {
            Args: { date_from: string; date_to: string; p_brand_name?: string }
            Returns: number
          }
        | {
            Args: {
              date_from: string
              date_to: string
              p_brand_name?: string
              p_company?: string
            }
            Returns: number
          }
      get_epayment_charges_breakdown: {
        Args: {
          p_brand_name?: string
          p_company?: string
          p_date_from: string
          p_date_to: string
        }
        Returns: {
          bank_fee: number
          payment_brand: string
          payment_method: string
          total_sales: number
          transaction_count: number
        }[]
      }
      get_foreign_keys_info: {
        Args: Record<PropertyKey, never>
        Returns: {
          column_name: string
          constraint_name: string
          foreign_column_name: string
          foreign_table_name: string
          table_name: string
        }[]
      }
      get_income_statement_brand_aggregates: {
        Args: {
          p_brand_name?: string
          p_company?: string
          p_end_int: number
          p_start_int: number
        }
        Returns: {
          bank_fee: number
          brand_name: string
          coins: number
          cost_sold: number
          points_cost: number
          qty: number
          total: number
          tx_count: number
        }[]
      }
      get_income_statement_revenue_source_aggregates: {
        Args: {
          p_brand_name?: string
          p_company?: string
          p_end_int: number
          p_start_int: number
        }
        Returns: {
          cost_sold: number
          revenue_source: string
          total: number
          tx_count: number
        }[]
      }
      get_indexes_info: {
        Args: Record<PropertyKey, never>
        Returns: {
          indexdef: string
          indexname: string
          tablename: string
        }[]
      }
      get_koon_backfill_summary: { Args: { p_run_id: string }; Returns: Json }
      get_my_email_password: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_next_task_seq_number: {
        Args: { p_department_id: string }
        Returns: number
      }
      get_password_access_logs: {
        Args: {
          p_from_date?: string
          p_limit?: number
          p_table_name?: string
          p_to_date?: string
          p_user_id?: string
        }
        Returns: {
          access_type: string
          accessed_record_id: string
          accessed_table: string
          created_at: string
          id: string
          user_email: string
          user_id: string
        }[]
      }
      get_payment_method_report: {
        Args: {
          p_from_date: string
          p_limit?: number
          p_offset?: number
          p_to_date: string
        }
        Returns: {
          bank_fee: number
          line_count: number
          order_count: number
          payment_brand: string
          payment_method: string
          payment_type: string
          report_date: number
          total_amount: number
        }[]
      }
      get_payment_whatif_aggregates: {
        Args: { p_date_from: string; p_date_to: string }
        Returns: {
          payment_brand: string
          payment_method: string
          total_sales: number
          transaction_count: number
        }[]
      }
      get_points_summary:
        | {
            Args: { date_from: string; date_to: string }
            Returns: {
              total_cost: number
              total_sales: number
            }[]
          }
        | {
            Args: { date_from: string; date_to: string; p_brand_name?: string }
            Returns: {
              total_cost: number
              total_sales: number
            }[]
          }
        | {
            Args: {
              date_from: string
              date_to: string
              p_brand_name?: string
              p_company?: string
            }
            Returns: {
              total_cost: number
              total_sales: number
            }[]
          }
      get_primary_keys_info: {
        Args: Record<PropertyKey, never>
        Returns: {
          column_name: string
          table_name: string
        }[]
      }
      get_products_without_transactions: {
        Args: { p_date_from: string; p_date_to: string }
        Returns: {
          brand_code: string
          brand_name: string
          product_id: string
          product_name: string
          sku: string
          status: string
        }[]
      }
      get_rls_policies_info: {
        Args: Record<PropertyKey, never>
        Returns: {
          cmd: string
          permissive: string
          policyname: string
          qual: string
          roles: string
          tablename: string
          with_check: string
        }[]
      }
      get_schema_migrations: {
        Args: Record<PropertyKey, never>
        Returns: {
          name: string
          version: string
        }[]
      }
      get_table_columns_info: {
        Args: Record<PropertyKey, never>
        Returns: {
          character_maximum_length: number
          column_default: string
          column_name: string
          data_type: string
          is_nullable: string
          numeric_precision: number
          numeric_scale: number
          ordinal_position: number
          table_name: string
          udt_name: string
        }[]
      }
      get_triggers_info: {
        Args: Record<PropertyKey, never>
        Returns: {
          action_statement: string
          action_timing: string
          event_manipulation: string
          event_object_table: string
          trigger_name: string
        }[]
      }
      get_unmatched_transaction_products: {
        Args: { p_date_from: string; p_date_to: string }
        Returns: {
          brand_code: string
          brand_name: string
          product_id: string
          product_name: string
          transaction_count: number
        }[]
      }
      get_user_defined_types_info: {
        Args: Record<PropertyKey, never>
        Returns: {
          base_type: string
          enum_values: string[]
          type_name: string
          type_schema: string
          type_type: string
        }[]
      }
      get_user_email_password: { Args: { email_id: string }; Returns: string }
      guest_can_edit_project: {
        Args: { p_project_id: string; p_user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      http: {
        Args: { request: Database["public"]["CompositeTypes"]["http_request"] }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "http_request"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_delete:
        | {
            Args: { uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: { content: string; content_type: string; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      http_get:
        | {
            Args: { uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: { data: Json; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      http_head: {
        Args: { uri: string }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "*"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_header: {
        Args: { field: string; value: string }
        Returns: Database["public"]["CompositeTypes"]["http_header"]
        SetofOptions: {
          from: "*"
          to: "http_header"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_list_curlopt: {
        Args: Record<PropertyKey, never>
        Returns: {
          curlopt: string
          value: string
        }[]
      }
      http_patch: {
        Args: { content: string; content_type: string; uri: string }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "*"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_post:
        | {
            Args: { content: string; content_type: string; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: { data: Json; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      http_put: {
        Args: { content: string; content_type: string; uri: string }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "*"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_reset_curlopt: { Args: Record<PropertyKey, never>; Returns: boolean }
      http_set_curlopt: {
        Args: { curlopt: string; value: string }
        Returns: boolean
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      is_conversation_participant: {
        Args: { p_conversation_id: string; p_user_id: string }
        Returns: boolean
      }
      is_project_guest: {
        Args: { p_project_id: string; p_user_id: string }
        Returns: boolean
      }
      is_project_manager: {
        Args: { p_project_id: string; p_user_id: string }
        Returns: boolean
      }
      is_project_member: {
        Args: { p_project_id: string; p_user_id: string }
        Returns: boolean
      }
      log_password_access: {
        Args: { p_accessed_record_id?: string; p_accessed_table: string }
        Returns: undefined
      }
      may_approve_wfh_recovery: {
        Args: { _employee_id: string; _work_date: string }
        Returns: boolean
      }
      postgres_fdw_disconnect: { Args: { "": string }; Returns: boolean }
      postgres_fdw_disconnect_all: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      postgres_fdw_get_connections: {
        Args: Record<PropertyKey, never>
        Returns: Record<string, unknown>[]
      }
      postgres_fdw_handler: {
        Args: Record<PropertyKey, never>
        Returns: unknown
      }
      prepare_koon_backfill: {
        Args: { p_phase: number; p_run_id: string }
        Returns: undefined
      }
      project_guest_role: {
        Args: { p_project_id: string; p_user_id: string }
        Returns: string
      }
      refresh_koon_backfill_run: {
        Args: { p_run_id: string }
        Returns: undefined
      }
      revenue_by_brand_type: {
        Args: { date_from: string; date_to: string; p_brand_type?: string }
        Returns: {
          brand_type_name: string
          total_qty: number
          total_revenue: number
          transaction_count: number
        }[]
      }
      revenue_by_brand_type_brands: {
        Args: { date_from: string; date_to: string; p_brand_type: string }
        Returns: {
          brand_name: string
          total_qty: number
          total_revenue: number
          transaction_count: number
        }[]
      }
      revenue_by_brand_type_products: {
        Args: { date_from: string; date_to: string; p_brand_name: string }
        Returns: {
          product_name: string
          total_qty: number
          total_revenue: number
          transaction_count: number
        }[]
      }
      sales_trend: {
        Args: { date_from: string; date_to: string }
        Returns: {
          created_at_date: string
          total_sum: number
        }[]
      }
      text_to_bytea: { Args: { data: string }; Returns: string }
      transactions_summary:
        | {
            Args: { date_from: string; date_to: string; p_brand_name?: string }
            Returns: {
              total_profit: number
              total_sales: number
              tx_count: number
            }[]
          }
        | {
            Args: {
              date_from: string
              date_to: string
              p_brand_name?: string
              p_company?: string
            }
            Returns: {
              total_profit: number
              total_sales: number
              tx_count: number
            }[]
          }
      update_bank_fees_from_payment_brand: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      update_ordertotals_bank_fees: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      update_ordertotals_bank_fees_by_brand:
        | { Args: { brand_name: string }; Returns: number }
        | { Args: { batch_size?: number; brand_name: string }; Returns: number }
      update_ordertotals_bank_fees_by_pair: {
        Args: {
          batch_size?: number
          p_brand_name: string
          p_payment_type: string
        }
        Returns: number
      }
      update_software_license_status: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      urlencode:
        | { Args: { data: Json }; Returns: string }
        | {
            Args: { string: string }
            Returns: {
              error: true
            } & "Could not choose the best candidate function between: public.urlencode(string => bytea), public.urlencode(string => varchar). Try renaming the parameters or the function itself in the database so function overloading can be resolved"
          }
        | {
            Args: { string: string }
            Returns: {
              error: true
            } & "Could not choose the best candidate function between: public.urlencode(string => bytea), public.urlencode(string => varchar). Try renaming the parameters or the function itself in the database so function overloading can be resolved"
          }
      xq: { Args: { q: string }; Returns: Json }
    }
    Enums: {
      app_role: "admin" | "user"
      employment_status: "active" | "on_leave" | "terminated" | "suspended"
      integration_access_target: "user" | "role" | "group"
      integration_status: "active" | "warning" | "error" | "disabled"
      integration_type: "oauth" | "api_key" | "webhook"
      shift_type: "fixed" | "rotating"
    }
    CompositeTypes: {
      dblink_pkey_results: {
        position: number | null
        colname: string | null
      }
      http_header: {
        field: string | null
        value: string | null
      }
      http_request: {
        method: unknown
        uri: string | null
        headers: Database["public"]["CompositeTypes"]["http_header"][] | null
        content_type: string | null
        content: string | null
      }
      http_response: {
        status: number | null
        content_type: string | null
        headers: Database["public"]["CompositeTypes"]["http_header"][] | null
        content: string | null
      }
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
      employment_status: ["active", "on_leave", "terminated", "suspended"],
      integration_access_target: ["user", "role", "group"],
      integration_status: ["active", "warning", "error", "disabled"],
      integration_type: ["oauth", "api_key", "webhook"],
      shift_type: ["fixed", "rotating"],
    },
  },
} as const
